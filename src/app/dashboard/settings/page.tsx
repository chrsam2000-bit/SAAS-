import type { Metadata } from "next";
import { requireAuth } from "@/lib/auth";
import { PageHeader } from "@/components/dashboard/page-header";
import {
  ProfileForm,
  PasswordForm,
  DangerZone,
} from "@/components/dashboard/settings-forms";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  const { user } = await requireAuth();

  return (
    <div>
      <PageHeader
        title="Settings"
        description="Manage your account and security preferences."
      />
      <div className="space-y-6">
        <ProfileForm initialName={user.name} initialEmail={user.email} />
        <PasswordForm />
        <DangerZone />
      </div>
    </div>
  );
}
