import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import {
  isLocalAdminEnabled,
  LOCAL_ADMIN_COOKIE,
  verifyLocalAdminToken,
} from "@/lib/local-admin";
import type { Profile } from "@/types/database";

export interface AdminSession {
  userId: string;
  email: string;
  profile: Profile;
}

/**
 * Strictly verifies on the server that the current user is authenticated
 * AND has `role = 'admin'` in `public.profiles`.
 * Redirects to `/admin/login` otherwise.
 */
export async function requireAdmin(): Promise<AdminSession> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    if (isLocalAdminEnabled()) {
      const cookieStore = await cookies();
      const token = cookieStore.get(LOCAL_ADMIN_COOKIE)?.value;
      if (await verifyLocalAdminToken(token)) {
        const email = process.env.LOCAL_ADMIN_EMAIL || "admin@aurelia-advisory.com";
        return {
          userId: "local-preview-admin",
          email,
          profile: {
            id: "local-preview-admin",
            full_name: "Primary Administrator",
            email,
            role: "admin",
            avatar_url: null,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
        };
      }
      redirect("/admin/login");
    }
    redirect("/admin/login?error=unconfigured");
  }

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/admin/login");
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single<Profile>();

  if (profileError || !profile || profile.role !== "admin") {
    redirect("/admin/login?error=unauthorized");
  }

  return {
    userId: user.id,
    email: user.email ?? profile.email,
    profile,
  };
}

/**
 * Non-redirecting admin verifier for Server Actions and Route Handlers.
 */
export async function verifyAdminAction(): Promise<AdminSession | null> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return null;

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single<Profile>();

  if (!profile || profile.role !== "admin") return null;

  return {
    userId: user.id,
    email: user.email ?? profile.email,
    profile,
  };
}
