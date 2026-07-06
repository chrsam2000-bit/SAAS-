import { prisma } from "@/lib/db";
import { verifyPassword } from "@/lib/password";
import { createSession } from "@/lib/session";
import { loginSchema } from "@/lib/validation";
import { handle, HttpError, ok, parseBody } from "@/lib/http";

export const POST = handle(async (request) => {
  const { email, password } = await parseBody(request, loginSchema);

  const user = await prisma.user.findUnique({ where: { email } });
  // Always run a comparison-shaped check to reduce user-enumeration timing
  // differences, then fail with a generic message.
  const valid = user
    ? await verifyPassword(password, user.passwordHash)
    : await verifyPassword(password, "$2a$12$invalidinvalidinvalidinvalidinvalidinvalidinvalidinva");

  if (!user || !valid) {
    throw new HttpError("Invalid email or password", 401);
  }

  await createSession(user.id);

  return ok({ id: user.id, name: user.name, email: user.email });
});
