import type { Metadata } from "next";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getPlan } from "@/lib/plans";
import { formatDate } from "@/lib/format";
import { PageHeader } from "@/components/dashboard/page-header";
import {
  ProjectsManager,
  type ClientProject,
} from "@/components/dashboard/projects-manager";

export const metadata: Metadata = { title: "Projects" };

export default async function ProjectsPage() {
  const { organization } = await requireAuth();
  if (!organization) return null;

  const projects = await prisma.project.findMany({
    where: { organizationId: organization.id },
    orderBy: { createdAt: "desc" },
  });
  const plan = getPlan(organization.subscription?.plan ?? "FREE");

  const initialProjects: ClientProject[] = projects.map((project) => ({
    id: project.id,
    name: project.name,
    description: project.description,
    status: project.status,
    createdAtLabel: formatDate(project.createdAt),
  }));

  return (
    <div>
      <PageHeader
        title="Projects"
        description="Create and manage the projects in your organization."
      />
      <ProjectsManager
        initialProjects={initialProjects}
        projectLimit={plan.projectLimit}
        planName={plan.name}
      />
    </div>
  );
}
