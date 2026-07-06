import { Role } from "@prisma/client";
import { prisma } from "@/lib/db";
import { requireApiAuth } from "@/lib/auth";
import { destroySession } from "@/lib/session";
import { updateProfileSchema } from "@/lib/validation";
import { handle, HttpError, ok, parseBody } from "@/lib/http";

export const PATCH = handle(async (request) => {
  const { user } = await requireApiAuth();
  const data = await parseBody(request, updateProfileSchema);

  if (data.email && data.email !== user.email) {
    const taken = await prisma.user.findUnique({ where: { email: data.email } });
    if (taken) throw new HttpError("That email is already in use", 409);
  }

  const updated = await prisma.user.update({
    where: { id: user.id },
    data,
  });

  return ok({
    user: { id: updated.id, name: updated.name, email: updated.email },
  });
});

export const DELETE = handle(async () => {
  const { user } = await requireApiAuth();

  // Delete only organizations this user is the *sole* member of (which cascades
  // their projects and subscription). Organizations with other members are left
  // intact — this user's membership there is removed by the cascade on the user
  // delete below, so co-members keep their data.
  const owned = await prisma.membership.findMany({
    where: { userId: user.id, role: Role.OWNER },
    select: { organizationId: true },
  });
  for (const { organizationId } of owned) {
    const memberCount = await prisma.membership.count({
      where: { organizationId },
    });
    if (memberCount <= 1) {
      await prisma.organization.delete({ where: { id: organizationId } });
    }
  }
  await prisma.user.delete({ where: { id: user.id } });
  await destroySession();

  return ok({ success: true });
});
