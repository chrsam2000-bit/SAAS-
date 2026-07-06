import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import type { Organization, Role, Subscription, User } from "@prisma/client";
import { prisma } from "./db";
import { getSessionUser } from "./session";

export type SafeUser = Omit<User, "passwordHash">;

export interface AuthContext {
  user: SafeUser;
  organization: (Organization & { subscription: Subscription | null }) | null;
  role: Role | null;
}

function toSafeUser(user: User): SafeUser {
  // Strip the password hash before it ever reaches a component.
  const { passwordHash: _passwordHash, ...safe } = user;
  return safe;
}

/**
 * Return the authenticated user together with their primary organization
 * (the org they own, falling back to their earliest membership), or null.
 *
 * `cache` de-duplicates the work within a single server request so multiple
 * components can call it without extra DB round-trips.
 */
const ROLE_RANK: Record<Role, number> = { OWNER: 0, ADMIN: 1, MEMBER: 2 };

export const getAuth = cache(async (): Promise<AuthContext | null> => {
  const user = await getSessionUser();
  if (!user) return null;

  // Choose the user's primary organization: the one they own, then their
  // earliest membership. Roles are ranked in application code rather than via
  // `orderBy: { role }` because that sorts the enum column lexically on SQLite
  // (ADMIN < MEMBER < OWNER) — the opposite of the intended priority.
  const memberships = await prisma.membership.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "asc" },
    include: { organization: { include: { subscription: true } } },
  });

  const primary = memberships
    .slice()
    .sort((a, b) => ROLE_RANK[a.role] - ROLE_RANK[b.role])[0];

  return {
    user: toSafeUser(user),
    organization: primary?.organization ?? null,
    role: primary?.role ?? null,
  };
});

/** Like {@link getAuth} but redirects unauthenticated visitors to /login. */
export async function requireAuth(): Promise<AuthContext> {
  const auth = await getAuth();
  if (!auth) redirect("/login");
  return auth;
}

/** Assert an authenticated user for an API route, or throw {@link AuthError}. */
export async function requireApiAuth(): Promise<AuthContext> {
  const auth = await getAuth();
  if (!auth) throw new AuthError("Not authenticated", 401);
  return auth;
}

/**
 * Resolve the organization a request is acting on and assert the current user
 * is a member. Throws {@link AuthError} on any failure so API routes can map it
 * to an HTTP status.
 */
export async function requireOrgMember(): Promise<{
  user: SafeUser;
  organization: Organization & { subscription: Subscription | null };
  role: Role;
}> {
  const auth = await requireApiAuth();
  if (!auth.organization || !auth.role) {
    throw new AuthError("No organization", 403);
  }
  return {
    user: auth.user,
    organization: auth.organization,
    role: auth.role,
  };
}

export class AuthError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
    this.name = "AuthError";
  }
}
