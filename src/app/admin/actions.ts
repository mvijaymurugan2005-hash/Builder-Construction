"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { LOCAL_ADMIN_COOKIE } from "@/lib/local-admin";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { verifyAdminAction } from "@/lib/supabase/auth";
import { enquiryUpdateSchema } from "@/lib/validations/enquiry";
import { serviceSchema } from "@/lib/validations/service";
import {
  aboutSettingsSchema,
  brandSettingsSchema,
  contactSettingsSchema,
  heroSettingsSchema,
  socialSettingsSchema,
  testimonialSchema,
} from "@/lib/validations/content";

export interface ActionResult {
  success: boolean;
  error?: string;
}

async function getAdminContext() {
  const admin = await verifyAdminAction();
  if (!admin) {
    return { error: "Unauthorized. Admin privileges are required." };
  }
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return { error: "Supabase client is not configured." };
  }
  return { admin, supabase };
}

/* ============================================================================
 * ENQUIRY ACTIONS
 * ========================================================================== */

export async function updateEnquiryAction(input: {
  id: string;
  status: string;
  admin_notes: string;
}): Promise<ActionResult> {
  const ctx = await getAdminContext();
  if ("error" in ctx) return { success: false, error: ctx.error };

  const parsed = enquiryUpdateSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: "Invalid enquiry update data." };
  }

  const { error } = await ctx.supabase
    .from("enquiries")
    .update({
      status: parsed.data.status,
      admin_notes: parsed.data.admin_notes,
    })
    .eq("id", parsed.data.id);

  if (error) return { success: false, error: error.message };

  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/enquiries");
  return { success: true };
}

export async function deleteEnquiryAction(id: string): Promise<ActionResult> {
  const ctx = await getAdminContext();
  if ("error" in ctx) return { success: false, error: ctx.error };

  const { error } = await ctx.supabase.from("enquiries").delete().eq("id", id);
  if (error) return { success: false, error: error.message };

  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/enquiries");
  return { success: true };
}

/* ============================================================================
 * SERVICES ACTIONS
 * ========================================================================== */

export async function saveServiceAction(input: unknown): Promise<ActionResult> {
  const ctx = await getAdminContext();
  if ("error" in ctx) return { success: false, error: ctx.error };

  const parsed = serviceSchema.safeParse(input);
  if (!parsed.success) {
    const firstErr =
      Object.values(parsed.error.flatten().fieldErrors)[0]?.[0] ||
      "Please check the service form fields.";
    return { success: false, error: firstErr };
  }

  const { id, ...payload } = parsed.data;

  if (id) {
    const { error } = await ctx.supabase
      .from("services")
      .update(payload)
      .eq("id", id);
    if (error) return { success: false, error: error.message };
  } else {
    const { error } = await ctx.supabase.from("services").insert(payload);
    if (error) return { success: false, error: error.message };
  }

  revalidatePath("/");
  revalidatePath("/services");
  revalidatePath(`/services/${payload.slug}`);
  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/services");
  return { success: true };
}

export async function toggleServicePublishAction(
  id: string,
  isPublished: boolean
): Promise<ActionResult> {
  const ctx = await getAdminContext();
  if ("error" in ctx) return { success: false, error: ctx.error };

  const { error } = await ctx.supabase
    .from("services")
    .update({ is_published: isPublished })
    .eq("id", id);

  if (error) return { success: false, error: error.message };

  revalidatePath("/");
  revalidatePath("/services");
  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/services");
  return { success: true };
}

export async function updateServiceOrderAction(
  id: string,
  displayOrder: number
): Promise<ActionResult> {
  const ctx = await getAdminContext();
  if ("error" in ctx) return { success: false, error: ctx.error };

  const { error } = await ctx.supabase
    .from("services")
    .update({ display_order: Math.max(0, Math.floor(displayOrder)) })
    .eq("id", id);

  if (error) return { success: false, error: error.message };

  revalidatePath("/");
  revalidatePath("/services");
  revalidatePath("/admin/services");
  return { success: true };
}

export async function deleteServiceAction(id: string): Promise<ActionResult> {
  const ctx = await getAdminContext();
  if ("error" in ctx) return { success: false, error: ctx.error };

  const { error } = await ctx.supabase.from("services").delete().eq("id", id);
  if (error) return { success: false, error: error.message };

  revalidatePath("/");
  revalidatePath("/services");
  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/services");
  return { success: true };
}

/* ============================================================================
 * WEBSITE CONTENT & TESTIMONIALS ACTIONS
 * ========================================================================== */

const SETTING_SCHEMAS = {
  brand: brandSettingsSchema,
  hero: heroSettingsSchema,
  about: aboutSettingsSchema,
  contact: contactSettingsSchema,
  social: socialSettingsSchema,
} as const;

export async function saveSiteSettingAction(
  key: keyof typeof SETTING_SCHEMAS | "stats",
  value: unknown
): Promise<ActionResult> {
  const ctx = await getAdminContext();
  if ("error" in ctx) return { success: false, error: ctx.error };

  let validatedValue = value;
  if (key !== "stats") {
    const schema = SETTING_SCHEMAS[key];
    const parsed = schema.safeParse(value);
    if (!parsed.success) {
      return {
        success: false,
        error: "Please ensure all required fields are valid.",
      };
    }
    validatedValue = parsed.data;
  }

  const { error } = await ctx.supabase.from("site_settings").upsert(
    {
      setting_key: key,
      setting_value: validatedValue,
    },
    { onConflict: "setting_key" }
  );

  if (error) return { success: false, error: error.message };

  revalidatePath("/", "layout");
  revalidatePath("/about");
  revalidatePath("/services");
  revalidatePath("/contact");
  revalidatePath("/admin/content");
  return { success: true };
}

export async function saveTestimonialAction(
  input: unknown
): Promise<ActionResult> {
  const ctx = await getAdminContext();
  if ("error" in ctx) return { success: false, error: ctx.error };

  const parsed = testimonialSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: "Please complete all required testimonial fields." };
  }

  const { id, ...payload } = parsed.data;

  if (id) {
    const { error } = await ctx.supabase
      .from("testimonials")
      .update(payload)
      .eq("id", id);
    if (error) return { success: false, error: error.message };
  } else {
    const { error } = await ctx.supabase.from("testimonials").insert(payload);
    if (error) return { success: false, error: error.message };
  }

  revalidatePath("/");
  revalidatePath("/admin/content");
  return { success: true };
}

export async function deleteTestimonialAction(
  id: string
): Promise<ActionResult> {
  const ctx = await getAdminContext();
  if ("error" in ctx) return { success: false, error: ctx.error };

  const { error } = await ctx.supabase
    .from("testimonials")
    .delete()
    .eq("id", id);
  if (error) return { success: false, error: error.message };

  revalidatePath("/");
  revalidatePath("/admin/content");
  return { success: true };
}

/* ============================================================================
 * ADMIN PROFILE & AUTH ACTIONS
 * ========================================================================== */

export async function updateAdminProfileAction(
  fullName: string
): Promise<ActionResult> {
  const ctx = await getAdminContext();
  if ("error" in ctx) return { success: false, error: ctx.error };

  const trimmed = fullName.trim();
  if (trimmed.length < 2) {
    return { success: false, error: "Name must be at least 2 characters." };
  }

  const { error } = await ctx.supabase
    .from("profiles")
    .update({ full_name: trimmed })
    .eq("id", ctx.admin.userId);

  if (error) return { success: false, error: error.message };

  revalidatePath("/admin", "layout");
  return { success: true };
}

export async function signOutAdminAction() {
  const cookieStore = await cookies();
  cookieStore.delete(LOCAL_ADMIN_COOKIE);

  const supabase = await createServerSupabaseClient();
  if (supabase) {
    await supabase.auth.signOut();
  }
  redirect("/admin/login");
}
