"use client";

import { useState, useTransition, type FormEvent } from "react";
import { CheckCircle2, AlertCircle, KeyRound, Loader2, Save } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { updateAdminProfileAction } from "@/app/admin/actions";

interface SettingsManagerProps {
  initialName: string;
  email: string;
  role: string;
}

export function SettingsManager({
  initialName,
  email,
  role,
}: SettingsManagerProps) {
  const [fullName, setFullName] = useState(initialName);
  const [profileNotice, setProfileNotice] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordNotice, setPasswordNotice] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [isPending, startTransition] = useTransition();

  function handleSaveProfile(e: FormEvent) {
    e.preventDefault();
    setProfileNotice(null);
    startTransition(async () => {
      const res = await updateAdminProfileAction(fullName);
      if (res.success) {
        setProfileNotice({
          type: "success",
          text: "Admin profile updated successfully.",
        });
      } else {
        setProfileNotice({
          type: "error",
          text: res.error || "Could not update profile.",
        });
      }
    });
  }

  async function handleChangePassword(e: FormEvent) {
    e.preventDefault();
    setPasswordNotice(null);

    if (newPassword.length < 8) {
      setPasswordNotice({
        type: "error",
        text: "New password must be at least 8 characters.",
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordNotice({
        type: "error",
        text: "Passwords do not match.",
      });
      return;
    }

    setPasswordLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) {
        setPasswordNotice({ type: "error", text: error.message });
      } else {
        setPasswordNotice({
          type: "success",
          text: "Password changed successfully via Supabase Auth.",
        });
        setNewPassword("");
        setConfirmPassword("");
      }
    } catch {
      setPasswordNotice({
        type: "error",
        text: "Failed to update password.",
      });
    } finally {
      setPasswordLoading(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* Profile Form */}
      <form
        onSubmit={handleSaveProfile}
        className="space-y-5 border border-navy/10 bg-white p-6 sm:p-8"
      >
        <div>
          <h2 className="font-serif text-2xl font-semibold text-navy">
            Admin Profile
          </h2>
          <p className="mt-1 text-xs text-muted">
            Manage your administrator display information.
          </p>
        </div>

        {profileNotice && (
          <div
            className={`flex items-center gap-2 border p-3 text-xs ${
              profileNotice.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            {profileNotice.type === "success" ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0" />
            )}
            <span>{profileNotice.text}</span>
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
            Full Name
          </label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="mt-1.5 w-full border border-navy/20 px-3.5 py-2.5 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
            Email Address
          </label>
          <input
            type="email"
            disabled
            value={email}
            className="mt-1.5 w-full border border-navy/10 bg-stone px-3.5 py-2.5 text-sm text-muted"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
            Access Role
          </label>
          <p className="mt-1.5 inline-block border border-gold/40 bg-gold/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-gold-dark">
            {role}
          </p>
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center gap-2 bg-navy px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-gold hover:text-navy disabled:opacity-60"
        >
          {isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          Update Profile
        </button>
      </form>

      {/* Change Password Form */}
      <form
        onSubmit={handleChangePassword}
        className="space-y-5 border border-navy/10 bg-white p-6 sm:p-8"
      >
        <div>
          <h2 className="font-serif text-2xl font-semibold text-navy">
            Security &amp; Password
          </h2>
          <p className="mt-1 text-xs text-muted">
            Update your administrator password securely through Supabase Auth.
          </p>
        </div>

        {passwordNotice && (
          <div
            className={`flex items-center gap-2 border p-3 text-xs ${
              passwordNotice.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            {passwordNotice.type === "success" ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0" />
            )}
            <span>{passwordNotice.text}</span>
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
            New Password
          </label>
          <input
            type="password"
            required
            minLength={8}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Minimum 8 characters"
            className="mt-1.5 w-full border border-navy/20 px-3.5 py-2.5 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
            Confirm New Password
          </label>
          <input
            type="password"
            required
            minLength={8}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Re-enter new password"
            className="mt-1.5 w-full border border-navy/20 px-3.5 py-2.5 text-sm"
          />
        </div>

        <button
          type="submit"
          disabled={passwordLoading}
          className="inline-flex items-center gap-2 bg-navy px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-gold hover:text-navy disabled:opacity-60"
        >
          {passwordLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <KeyRound className="h-4 w-4" />
          )}
          Change Password
        </button>
      </form>
    </div>
  );
}
