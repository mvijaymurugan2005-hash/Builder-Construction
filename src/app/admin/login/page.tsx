import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";
import { LoginForm } from "@/components/admin/LoginForm";
import { DEFAULT_SITE_CONTENT } from "@/config/site";
import { isLocalAdminEnabled } from "@/lib/local-admin";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

interface AdminLoginPageProps {
  searchParams: Promise<{ redirect?: string; error?: string }>;
}

export default async function AdminLoginPage({
  searchParams,
}: AdminLoginPageProps) {
  const { redirect: redirectTo, error } = await searchParams;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-navy px-6 py-12 text-white">
      <div className="w-full max-w-md border border-white/10 bg-charcoal p-8 shadow-2xl sm:p-10">
        <div className="mb-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center border border-gold/60 bg-navy text-gold">
            <Shield className="h-5 w-5" />
          </div>
          <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
            {DEFAULT_SITE_CONTENT.brand.shortName} · Admin Portal
          </p>
          <h1 className="mt-2 font-serif text-3xl font-medium text-white">
            Executive Console
          </h1>
          <p className="mt-2 text-xs text-white/60">
            Authorized personnel only. Protected by Supabase Authentication.
          </p>
        </div>

        <LoginForm
          redirectTo={redirectTo}
          initialError={error}
          localPreviewEnabled={isLocalAdminEnabled()}
        />

        <div className="mt-8 border-t border-white/10 pt-6 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-white/60 transition-colors hover:text-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
