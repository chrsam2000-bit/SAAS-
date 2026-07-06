import type { Metadata } from "next";
import Link from "next/link";
import { requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getPlan } from "@/lib/plans";
import { PageHeader } from "@/components/dashboard/page-header";
import { StatCard } from "@/components/dashboard/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "Overview" };

export default async function OverviewPage() {
  const { user, organization } = await requireAuth();

  if (!organization) {
    return (
      <div>
        <PageHeader title={`Welcome, ${user.name.split(" ")[0]}`} />
        <Card className="p-8 text-center text-sm text-slate-500">
          You&apos;re not part of an organization yet.
        </Card>
      </div>
    );
  }

  const plan = getPlan(organization.subscription?.plan ?? "FREE");

  const [totalProjects, activeProjects, memberCount, recentProjects] =
    await Promise.all([
      prisma.project.count({ where: { organizationId: organization.id } }),
      prisma.project.count({
        where: { organizationId: organization.id, status: "ACTIVE" },
      }),
      prisma.membership.count({
        where: { organizationId: organization.id },
      }),
      prisma.project.findMany({
        where: { organizationId: organization.id },
        orderBy: { createdAt: "desc" },
        take: 5,
      }),
    ]);

  const limitLabel =
    plan.projectLimit === null ? "Unlimited" : `${plan.projectLimit}`;

  return (
    <div>
      <PageHeader
        title={`Welcome back, ${user.name.split(" ")[0]}`}
        description={`Here's what's happening at ${organization.name}.`}
        action={
          <Link
            href="/dashboard/projects"
            className={buttonVariants({ size: "sm" })}
          >
            New project
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Active projects"
          value={activeProjects}
          hint={`of ${limitLabel} allowed`}
        />
        <StatCard label="Total projects" value={totalProjects} />
        <StatCard
          label="Team members"
          value={memberCount}
          hint={memberCount === 1 ? "Just you" : undefined}
        />
        <StatCard label="Current plan" value={plan.name} hint={`$${plan.price}/mo`} />
      </div>

      <div className="mt-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent projects</CardTitle>
            <Link
              href="/dashboard/projects"
              className="text-sm font-medium text-brand-600 hover:text-brand-700"
            >
              View all
            </Link>
          </CardHeader>
          <CardContent>
            {recentProjects.length === 0 ? (
              <div className="rounded-lg border border-dashed border-slate-200 py-10 text-center">
                <p className="text-sm text-slate-500">No projects yet.</p>
                <Link
                  href="/dashboard/projects"
                  className="mt-3 inline-flex text-sm font-medium text-brand-600 hover:text-brand-700"
                >
                  Create your first project →
                </Link>
              </div>
            ) : (
              <ul className="divide-y divide-slate-100">
                {recentProjects.map((project) => (
                  <li
                    key={project.id}
                    className="flex items-center justify-between py-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-900">
                        {project.name}
                      </p>
                      {project.description && (
                        <p className="truncate text-xs text-slate-500">
                          {project.description}
                        </p>
                      )}
                    </div>
                    <Badge tone={project.status === "ACTIVE" ? "green" : "slate"}>
                      {project.status === "ACTIVE" ? "Active" : "Archived"}
                    </Badge>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
