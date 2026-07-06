import { PrismaClient, Plan, Role, ProjectStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const DEMO_EMAIL = "demo@saas.dev";
const DEMO_PASSWORD = "password123";

async function main() {
  const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 12);

  // Idempotent: wipe the demo user's org graph so re-seeding is safe.
  const existing = await prisma.user.findUnique({
    where: { email: DEMO_EMAIL },
    include: { memberships: true },
  });
  if (existing) {
    const orgIds = existing.memberships.map((m) => m.organizationId);
    await prisma.organization.deleteMany({ where: { id: { in: orgIds } } });
    await prisma.user.delete({ where: { id: existing.id } });
  }

  const user = await prisma.user.create({
    data: {
      email: DEMO_EMAIL,
      name: "Demo User",
      passwordHash,
    },
  });

  // Free the demo slug in case a non-demo organization is holding it, so the
  // create below can't hit a unique-constraint error.
  await prisma.organization.deleteMany({ where: { slug: "acme" } });

  const organization = await prisma.organization.create({
    data: {
      name: "Acme Inc.",
      slug: "acme",
      memberships: {
        create: { userId: user.id, role: Role.OWNER },
      },
      subscription: {
        create: {
          plan: Plan.PRO,
          currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        },
      },
      projects: {
        create: [
          {
            name: "Website redesign",
            description: "Refresh the marketing site and design system.",
            status: ProjectStatus.ACTIVE,
          },
          {
            name: "Mobile app v2",
            description: "Ship the React Native rewrite to the app stores.",
            status: ProjectStatus.ACTIVE,
          },
          {
            name: "Q1 growth experiments",
            description: "Onboarding funnel and pricing page A/B tests.",
            status: ProjectStatus.ARCHIVED,
          },
        ],
      },
    },
  });

  console.log("Seeded database:");
  console.log(`  User:  ${user.email} / ${DEMO_PASSWORD}`);
  console.log(`  Org:   ${organization.name} (${organization.slug})`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
