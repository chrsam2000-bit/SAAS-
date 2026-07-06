import { prisma } from "@/lib/db";
import { requireApiAuth } from "@/lib/auth";
import { hashPassword, verifyPassword } from "@/lib/password";
import {
  createSession,
  destroyUserSessions,
} from "@/lib/session";
import { changePasswordSchema } from "@/lib/validation";
import { handle, HttpError, ok, parseBody } from "@/lib/http";

export const POST = handle(async (request) => {
  const { user } = await requireApiAuth();
  const { currentPassword, newPassword } = await parseBody(
    request,
    changePasswordSchema,
  );

  const dbUser = await prisma.user.findUnique({ where: { id: user.id } });
  if (!dbUser || !(await verifyPassword(currentPassword, dbUser.passwordHash))) {
    throw new HttpError("Current password is incorrect", 400);
  }

  const passwordHash = await hashPassword(newPassword);
  await prisma.user.update({ where: { id: dbUser.id }, data: { passwordHash } });

  // Revoke every session (including this one), then re-issue for the current
  // device so the user stays signed in here but is logged out everywhere else.
  await destroyUserSessions(dbUser.id);
  await createSession(dbUser.id);

  return ok({ success: true });
});
