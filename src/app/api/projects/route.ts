import { prisma } from "@/lib/db";
import { requireOrgMember } from "@/lib/auth";
import { getPlan } from "@/lib/plans";
import { createProjectSchema } from "@/lib/validation";
import { handle, HttpError, ok, parseBody } from "@/lib/http";

export const GET = handle(async () => {
  const { organization } = await requireOrgMember();
  const projects = await prisma.project.findMany({
    where: { organizationId: organization.id },
    orderBy: { createdAt: "desc" },
  });
  return ok({ projects });
});

export const POST = handle(async (request) => {
  const { organization } = await requireOrgMember();
  const data = await parseBody(request, createProjectSchema);

  const plan = getPlan(organization.subscription?.plan ?? "FREE");
  if (plan.projectLimit !== null) {
    const activeCount = await prisma.project.count({
      where: { organizationId: organization.id, status: "ACTIVE" },
    });
    if (activeCount >= plan.projectLimit) {
      throw new HttpError(
        `The ${plan.name} plan is limited to ${plan.projectLimit} active projects. Upgrade to add more.`,
        403,
      );
    }
  }

  const project = await prisma.project.create({
    data: {
      organizationId: organization.id,
      name: data.name,
      description: data.description ?? "",
    },
  });

  return ok({ project }, 201);
});
