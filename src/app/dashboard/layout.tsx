import { requireAuth } from "@/lib/auth";
import { getPlan } from "@/lib/plans";
import { DashboardShell } from "@/components/dashboard/shell";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, organization } = await requireAuth();
  const planName = getPlan(organization?.subscription?.plan ?? "FREE").name;

  return (
    <DashboardShell
      user={{ name: user.name, email: user.email }}
      orgName={organization?.name ?? "Personal workspace"}
      planName={planName}
    >
      {children}
    </DashboardShell>
  );
}
