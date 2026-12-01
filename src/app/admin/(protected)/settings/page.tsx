import { requireAdmin } from "@/lib/supabase/auth";
import { SettingsManager } from "@/components/admin/SettingsManager";

export default async function AdminSettingsPage() {
  const admin = await requireAdmin();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-navy">
          Admin Settings
        </h1>
        <p className="mt-1 text-sm text-muted">
          Manage your administrator account, profile, and Supabase Auth
          credentials.
        </p>
      </div>
      <SettingsManager
        initialName={admin.profile.full_name}
        email={admin.email}
        role={admin.profile.role}
      />
    </div>
  );
}
