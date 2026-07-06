import { prisma } from "@/lib/db";
import { requireOrgMember } from "@/lib/auth";
import { getPlan } from "@/lib/plans";
import { updateProjectSchema } from "@/lib/validation";
import { handle, HttpError, ok, parseBody } from "@/lib/http";

async function findOwnedProject(id: string, organizationId: string) {
  const project = await prisma.project.findFirst({
    where: { id, organizationId },
  });
  if (!project) throw new HttpError("Project not found", 404);
  return project;
}

export const PATCH = handle<{ id: string }>(async (request, { params }) => {
  const { organization } = await requireOrgMember();
  const { id } = await params;
  const existing = await findOwnedProject(id, organization.id);

  const data = await parseBody(request, updateProjectSchema);

  // Re-enforce the plan's active-project limit when restoring an archived
  // project, mirroring the check on the create path.
  if (data.status === "ACTIVE" && existing.status === "ARCHIVED") {
    const plan = getPlan(organization.subscription?.plan ?? "FREE");
    if (plan.projectLimit !== null) {
      const activeCount = await prisma.project.count({
        where: { organizationId: organization.id, status: "ACTIVE" },
      });
      if (activeCount >= plan.projectLimit) {
        throw new HttpError(
          `The ${plan.name} plan is limited to ${plan.projectLimit} active projects. Archive another project or upgrade to restore this one.`,
          403,
        );
      }
    }
  }

  const project = await prisma.project.update({ where: { id }, data });
  return ok({ project });
});

export const DELETE = handle<{ id: string }>(async (_request, { params }) => {
  const { organization } = await requireOrgMember();
  const { id } = await params;
  await findOwnedProject(id, organization.id);

  await prisma.project.delete({ where: { id } });
  return ok({ success: true });
});
