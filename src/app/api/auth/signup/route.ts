import { Role } from "@prisma/client";
import { prisma } from "@/lib/db";
import { hashPassword } from "@/lib/password";
import { createSession } from "@/lib/session";
import { uniqueOrgSlug } from "@/lib/slug";
import { signupSchema } from "@/lib/validation";
import { handle, HttpError, ok, parseBody } from "@/lib/http";

export const POST = handle(async (request) => {
  const { name, email, password } = await parseBody(request, signupSchema);

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    throw new HttpError("An account with this email already exists", 409);
  }

  const passwordHash = await hashPassword(password);
  const orgName = `${name}'s Team`;
  const slug = await uniqueOrgSlug(orgName);

  const user = await prisma.user.create({
    data: {
      name,
      email,
      passwordHash,
      memberships: {
        create: {
          role: Role.OWNER,
          organization: {
            create: {
              name: orgName,
              slug,
              subscription: { create: { plan: "FREE" } },
            },
          },
        },
      },
    },
  });

  await createSession(user.id);

  return ok({ id: user.id, name: user.name, email: user.email }, 201);
});
