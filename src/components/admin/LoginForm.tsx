"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, Loader2, Lock } from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

interface LoginFormProps {
  redirectTo?: string;
  initialError?: string;
  localPreviewEnabled?: boolean;
}

export function LoginForm({
  redirectTo = "/admin/dashboard",
  initialError,
  localPreviewEnabled = false,
}: LoginFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>(
    initialError === "unauthorized"
      ? "Your account does not have administrator privileges."
      : initialError === "unconfigured"
        ? "Supabase environment variables are not configured yet."
        : ""
  );

  const configured = isSupabaseConfigured();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (!configured) {
      if (localPreviewEnabled) {
        setLoading(true);
        try {
          const res = await fetch("/api/admin/local-login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: email.trim(), password }),
          });
          const data = await res.json();
          if (!res.ok) {
            setError(data.error || "Invalid email or password.");
            setLoading(false);
            return;
          }
          router.push(redirectTo);
          router.refresh();
        } catch {
          setError("Unable to sign in. Please try again.");
          setLoading(false);
        }
        return;
      }

      setError(
        "Please configure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local first."
      );
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (signInError) {
        setError(signInError.message);
        setLoading(false);
        return;
      }

      router.push(redirectTo);
      router.refresh();
    } catch {
      setError("Unable to authenticate. Please try again.");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {!configured && !localPreviewEnabled && (
        <div className="border border-gold/40 bg-gold/10 p-4 text-xs leading-relaxed text-gold-light">
          <p className="font-semibold uppercase tracking-wider text-gold">
            Setup Required
          </p>
          <p className="mt-1 text-white/80">
            Connect your Supabase project in <code className="text-gold">.env.local</code>{" "}
            and run the SQL migrations in <code className="text-gold">supabase/migrations/</code>{" "}
            to enable live admin authentication.
          </p>
        </div>
      )}

      {!configured && localPreviewEnabled && (
        <div className="border border-gold/40 bg-gold/10 p-4 text-xs leading-relaxed text-gold-light">
          <p className="font-semibold uppercase tracking-wider text-gold">
            Local Preview Mode Active
          </p>
          <p className="mt-1 text-white/80">
            Sign in with your <code className="text-gold">.env.local</code> admin
            credentials. Add Supabase keys anytime to switch to live production auth.
          </p>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 border border-red-400/40 bg-red-500/10 p-3.5 text-xs text-red-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
          <span>{error}</span>
        </div>
      )}

      <div>
        <label
          htmlFor="admin-email"
          className="block text-xs font-semibold uppercase tracking-[0.14em] text-white/75"
        >
          Admin Email
        </label>
        <input
          id="admin-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="admin@yourcompany.com"
          className="mt-2 w-full border border-white/15 bg-navy px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-gold"
        />
      </div>

      <div>
        <label
          htmlFor="admin-password"
          className="block text-xs font-semibold uppercase tracking-[0.14em] text-white/75"
        >
          Password
        </label>
        <input
          id="admin-password"
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••••••"
          className="mt-2 w-full border border-white/15 bg-navy px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-gold"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-2 inline-flex w-full items-center justify-center gap-2 bg-gold px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-navy transition-colors hover:bg-gold-light disabled:opacity-60"
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Signing In...
          </>
        ) : (
          <>
            <Lock className="h-4 w-4" />
            Sign In to Dashboard
          </>
        )}
      </button>
    </form>
  );
}
