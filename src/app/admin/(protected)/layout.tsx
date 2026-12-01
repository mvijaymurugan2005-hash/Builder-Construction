import type { Metadata } from "next";
import { requireAdmin } from "@/lib/supabase/auth";
import { getSiteContent } from "@/lib/supabase/queries";
import { AdminShell } from "@/components/admin/AdminShell";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    default: "Admin Dashboard",
    template: "%s | Admin Portal",
  },
  robots: { index: false, follow: false },
};

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [admin, content] = await Promise.all([
    requireAdmin(),
    getSiteContent(),
  ]);

  return (
    <AdminShell
      adminName={admin.profile.full_name}
      adminEmail={admin.email}
      companyName={content.brand.companyName}
    >
      {children}
    </AdminShell>
  );
}
