import { createServerSupabaseClient } from "@/lib/supabase/server";
import {
  DEFAULT_SERVICES,
  DEFAULT_SITE_CONTENT,
  DEFAULT_TESTIMONIALS,
} from "@/config/site";
import type {
  DashboardMetrics,
  Enquiry,
  Service,
  SiteContent,
  Testimonial,
} from "@/types/database";

/**
 * Fetches site_settings merged cleanly with configurable defaults.
 */
export async function getSiteContent(): Promise<SiteContent> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return DEFAULT_SITE_CONTENT;

  try {
    const { data, error } = await supabase
      .from("site_settings")
      .select("setting_key, setting_value");

    if (error || !data || data.length === 0) {
      return DEFAULT_SITE_CONTENT;
    }

    const map = new Map<string, unknown>();
    for (const row of data) {
      map.set(row.setting_key, row.setting_value);
    }

    return {
      brand: {
        ...DEFAULT_SITE_CONTENT.brand,
        ...((map.get("brand") as Partial<SiteContent["brand"]>) ?? {}),
      },
      hero: {
        ...DEFAULT_SITE_CONTENT.hero,
        ...((map.get("hero") as Partial<SiteContent["hero"]>) ?? {}),
      },
      about: {
        ...DEFAULT_SITE_CONTENT.about,
        ...((map.get("about") as Partial<SiteContent["about"]>) ?? {}),
      },
      contact: {
        ...DEFAULT_SITE_CONTENT.contact,
        ...((map.get("contact") as Partial<SiteContent["contact"]>) ?? {}),
      },
      social: {
        ...DEFAULT_SITE_CONTENT.social,
        ...((map.get("social") as Partial<SiteContent["social"]>) ?? {}),
      },
      stats: Array.isArray(map.get("stats"))
        ? (map.get("stats") as SiteContent["stats"])
        : DEFAULT_SITE_CONTENT.stats,
    };
  } catch {
    return DEFAULT_SITE_CONTENT;
  }
}

function normalizeService(row: Record<string, unknown>): Service {
  return {
    id: String(row.id),
    title: String(row.title ?? ""),
    slug: String(row.slug ?? ""),
    short_description: String(row.short_description ?? ""),
    description: String(row.description ?? ""),
    image_url: row.image_url ? String(row.image_url) : null,
    features: Array.isArray(row.features)
      ? row.features.map((f) => String(f))
      : [],
    benefits: Array.isArray(row.benefits)
      ? row.benefits.map((b) => String(b))
      : [],
    is_published: Boolean(row.is_published),
    display_order: Number(row.display_order ?? 0),
    created_at: String(row.created_at ?? ""),
    updated_at: String(row.updated_at ?? ""),
  };
}

export async function getPublishedServices(): Promise<Service[]> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return DEFAULT_SERVICES;

  try {
    const { data, error } = await supabase
      .from("services")
      .select("*")
      .eq("is_published", true)
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error || !data) return DEFAULT_SERVICES;
    return data.map((row) => normalizeService(row as Record<string, unknown>));
  } catch {
    return DEFAULT_SERVICES;
  }
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return DEFAULT_SERVICES.find((s) => s.slug === slug) ?? null;
  }

  try {
    const { data, error } = await supabase
      .from("services")
      .select("*")
      .eq("slug", slug)
      .eq("is_published", true)
      .single();

    if (error || !data) {
      return DEFAULT_SERVICES.find((s) => s.slug === slug) ?? null;
    }
    return normalizeService(data as Record<string, unknown>);
  } catch {
    return DEFAULT_SERVICES.find((s) => s.slug === slug) ?? null;
  }
}

export async function getAllServicesAdmin(): Promise<Service[]> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return DEFAULT_SERVICES;

  const { data, error } = await supabase
    .from("services")
    .select("*")
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error || !data) return [];
  return data.map((row) => normalizeService(row as Record<string, unknown>));
}

export async function getPublishedTestimonials(): Promise<Testimonial[]> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return DEFAULT_TESTIMONIALS;

  try {
    const { data, error } = await supabase
      .from("testimonials")
      .select("*")
      .eq("is_published", true)
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error || !data) return DEFAULT_TESTIMONIALS;
    return data as Testimonial[];
  } catch {
    return DEFAULT_TESTIMONIALS;
  }
}

export async function getAllTestimonialsAdmin(): Promise<Testimonial[]> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return DEFAULT_TESTIMONIALS;

  const { data, error } = await supabase
    .from("testimonials")
    .select("*")
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error || !data) return [];
  return data as Testimonial[];
}

const SAMPLE_PREVIEW_ENQUIRIES: Enquiry[] = [
  {
    id: "preview-e1",
    full_name: "Arjun Krishnan",
    phone: "+91 98400 00001",
    email: "arjun.k@example-enterprise.com",
    service_id: null,
    service_name: "Corporate Strategy & Advisory",
    subject: "Regional Market Expansion Mandate",
    message:
      "We are evaluating a three-city commercial expansion over the next 18 months and would like to schedule an introductory partner consultation.",
    status: "new",
    admin_notes: "Sample preview record — connect Supabase to persist live enquiries.",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "preview-e2",
    full_name: "Sophia Lindqvist",
    phone: "+44 20 7946 0002",
    email: "s.lindqvist@northbridge-group.example",
    service_id: null,
    service_name: "Operational Excellence & Transformation",
    subject: "Supply Chain & Margin Diagnostic",
    message:
      "Seeking an independent operational diagnostic across our manufacturing and distribution units ahead of Q3 board planning.",
    status: "in_progress",
    admin_notes: "Initial discovery call scheduled.",
    created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
    updated_at: new Date(Date.now() - 86400000).toISOString(),
  },
];

export async function getAllEnquiriesAdmin(): Promise<Enquiry[]> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return SAMPLE_PREVIEW_ENQUIRIES;

  const { data, error } = await supabase
    .from("enquiries")
    .select("*")
    .order("created_at", { ascending: false });

  if (error || !data) return [];
  return data as Enquiry[];
}

export async function getDashboardMetrics(): Promise<{
  metrics: DashboardMetrics;
  recentEnquiries: Enquiry[];
}> {
  const supabase = await createServerSupabaseClient();
  const empty: DashboardMetrics = {
    totalEnquiries: 0,
    newEnquiries: 0,
    pendingEnquiries: 0,
    completedEnquiries: 0,
    totalServices: 0,
    publishedServices: 0,
  };

  if (!supabase) {
    return {
      metrics: {
        totalEnquiries: SAMPLE_PREVIEW_ENQUIRIES.length,
        newEnquiries: SAMPLE_PREVIEW_ENQUIRIES.filter((e) => e.status === "new").length,
        pendingEnquiries: SAMPLE_PREVIEW_ENQUIRIES.filter((e) => e.status === "in_progress").length,
        completedEnquiries: SAMPLE_PREVIEW_ENQUIRIES.filter((e) => e.status === "completed").length,
        totalServices: DEFAULT_SERVICES.length,
        publishedServices: DEFAULT_SERVICES.filter((s) => s.is_published).length,
      },
      recentEnquiries: SAMPLE_PREVIEW_ENQUIRIES,
    };
  }

  const [enquiriesRes, servicesRes] = await Promise.all([
    supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false }),
    supabase.from("services").select("id, is_published"),
  ]);

  const enquiries = (enquiriesRes.data ?? []) as Enquiry[];
  const services = servicesRes.data ?? [];

  const metrics: DashboardMetrics = {
    totalEnquiries: enquiries.length,
    newEnquiries: enquiries.filter((e) => e.status === "new").length,
    pendingEnquiries: enquiries.filter((e) => e.status === "in_progress").length,
    completedEnquiries: enquiries.filter((e) => e.status === "completed").length,
    totalServices: services.length,
    publishedServices: services.filter((s) => s.is_published).length,
  };

  return {
    metrics,
    recentEnquiries: enquiries.slice(0, 6),
  };
}
