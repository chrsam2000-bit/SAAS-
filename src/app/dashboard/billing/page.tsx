import type { Metadata } from "next";
import { requireAuth } from "@/lib/auth";
import { formatDate } from "@/lib/format";
import { PageHeader } from "@/components/dashboard/page-header";
import { BillingPanel } from "@/components/dashboard/billing-panel";

export const metadata: Metadata = { title: "Billing" };

export default async function BillingPage() {
  const { organization, role } = await requireAuth();
  if (!organization) return null;

  const subscription = organization.subscription;
  const currentPlan = subscription?.plan ?? "FREE";
  const canManage = role === "OWNER" || role === "ADMIN";
  const renewalLabel = subscription?.currentPeriodEnd
    ? formatDate(subscription.currentPeriodEnd)
    : null;

  return (
    <div>
      <PageHeader
        title="Billing"
        description="Manage your organization's subscription and plan."
      />
      <BillingPanel
        currentPlan={currentPlan}
        canManage={canManage}
        renewalLabel={renewalLabel}
      />
    </div>
  );
}
