import { prisma } from "./db";

/** Convert an arbitrary string into a URL-safe slug. */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
}

/**
 * Produce an organization slug that is guaranteed to be unique by appending a
 * short random suffix when the base slug is already taken.
 */
export async function uniqueOrgSlug(name: string): Promise<string> {
  const base = slugify(name) || "org";
  let candidate = base;

  for (let attempt = 0; attempt < 5; attempt++) {
    const existing = await prisma.organization.findUnique({
      where: { slug: candidate },
      select: { id: true },
    });
    if (!existing) return candidate;
    const suffix = Math.random().toString(36).slice(2, 7);
    candidate = `${base}-${suffix}`;
  }

  // Extremely unlikely fallback: timestamp-based suffix.
  return `${base}-${Date.now().toString(36)}`;
}
