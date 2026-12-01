"use client";

import { useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Loader2,
  Plus,
  Save,
  Trash2,
  AlertCircle,
} from "lucide-react";
import type { SiteContent, Testimonial } from "@/types/database";
import {
  deleteTestimonialAction,
  saveSiteSettingAction,
  saveTestimonialAction,
} from "@/app/admin/actions";

interface ContentManagerProps {
  initialContent: SiteContent;
  initialTestimonials: Testimonial[];
}

type TabKey = "brand" | "about" | "contact" | "testimonials";

export function ContentManager({
  initialContent,
  initialTestimonials,
}: ContentManagerProps) {
  const router = useRouter();
  const [tab, setTab] = useState<TabKey>("brand");
  const [brand, setBrand] = useState(initialContent.brand);
  const [hero, setHero] = useState(initialContent.hero);
  const [about, setAbout] = useState(initialContent.about);
  const [contact, setContact] = useState(initialContent.contact);
  const [social, setSocial] = useState(initialContent.social);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(initialTestimonials);

  const [newTestimonial, setNewTestimonial] = useState({
    client_name: "",
    client_role: "",
    company_name: "",
    quote: "",
    rating: 5,
    is_published: true,
    display_order: initialTestimonials.length + 1,
  });

  const [notice, setNotice] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  function saveSetting(
    key: "brand" | "hero" | "about" | "contact" | "social",
    value: unknown,
    label: string
  ) {
    setNotice(null);
    startTransition(async () => {
      const res = await saveSiteSettingAction(key, value);
      if (res.success) {
        setNotice({ type: "success", text: `${label} saved and published.` });
        router.refresh();
      } else {
        setNotice({ type: "error", text: res.error || "Failed to save." });
      }
    });
  }

  function handleSaveBrandAndHero(e: FormEvent) {
    e.preventDefault();
    setNotice(null);
    startTransition(async () => {
      const r1 = await saveSiteSettingAction("brand", brand);
      if (!r1.success) {
        setNotice({ type: "error", text: r1.error || "Failed to save brand." });
        return;
      }
      const r2 = await saveSiteSettingAction("hero", hero);
      if (!r2.success) {
        setNotice({ type: "error", text: r2.error || "Failed to save hero." });
        return;
      }
      setNotice({
        type: "success",
        text: "Branding and Homepage Hero updated successfully.",
      });
      router.refresh();
    });
  }

  function handleSaveContactAndSocial(e: FormEvent) {
    e.preventDefault();
    setNotice(null);
    startTransition(async () => {
      const r1 = await saveSiteSettingAction("contact", contact);
      if (!r1.success) {
        setNotice({
          type: "error",
          text: r1.error || "Failed to save contact settings.",
        });
        return;
      }
      const r2 = await saveSiteSettingAction("social", social);
      if (!r2.success) {
        setNotice({
          type: "error",
          text: r2.error || "Failed to save social links.",
        });
        return;
      }
      setNotice({
        type: "success",
        text: "Contact details, WhatsApp number, and social links updated.",
      });
      router.refresh();
    });
  }

  function handleAddTestimonial(e: FormEvent) {
    e.preventDefault();
    setNotice(null);
    startTransition(async () => {
      const res = await saveTestimonialAction(newTestimonial);
      if (!res.success) {
        setNotice({
          type: "error",
          text: res.error || "Failed to add testimonial.",
        });
        return;
      }
      setNewTestimonial({
        client_name: "",
        client_role: "",
        company_name: "",
        quote: "",
        rating: 5,
        is_published: true,
        display_order: testimonials.length + 2,
      });
      setNotice({ type: "success", text: "Testimonial added." });
      router.refresh();
    });
  }

  function handleDeleteTestimonial(id: string) {
    startTransition(async () => {
      const res = await deleteTestimonialAction(id);
      if (res.success) {
        setTestimonials((prev) => prev.filter((t) => t.id !== id));
        setNotice({ type: "success", text: "Testimonial removed." });
      }
    });
  }

  const tabs: { key: TabKey; label: string }[] = [
    { key: "brand", label: "Brand & Homepage Hero" },
    { key: "about", label: "About, Vision & Mission" },
    { key: "contact", label: "Contact, WhatsApp & Social" },
    { key: "testimonials", label: "Testimonials" },
  ];

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-navy/10 pb-3">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => {
              setTab(t.key);
              setNotice(null);
            }}
            className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
              tab === t.key
                ? "bg-navy text-gold"
                : "border border-navy/15 bg-white text-navy hover:border-gold"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {notice && (
        <div
          className={`flex items-center gap-2.5 border p-4 text-xs ${
            notice.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-red-200 bg-red-50 text-red-800"
          }`}
        >
          {notice.type === "success" ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0" />
          )}
          <span>{notice.text}</span>
        </div>
      )}

      {/* TAB 1: BRAND & HERO */}
      {tab === "brand" && (
        <form
          onSubmit={handleSaveBrandAndHero}
          className="space-y-8 border border-navy/10 bg-white p-6 sm:p-8"
        >
          <div>
            <h2 className="font-serif text-2xl font-semibold text-navy">
              Company Identity
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                  Company Name
                </label>
                <input
                  type="text"
                  required
                  value={brand.companyName}
                  onChange={(e) =>
                    setBrand({ ...brand, companyName: e.target.value })
                  }
                  className="mt-1.5 w-full border border-navy/20 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                  Short Monogram / Label
                </label>
                <input
                  type="text"
                  required
                  value={brand.shortName}
                  onChange={(e) =>
                    setBrand({ ...brand, shortName: e.target.value })
                  }
                  className="mt-1.5 w-full border border-navy/20 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                  Tagline
                </label>
                <input
                  type="text"
                  required
                  value={brand.tagline}
                  onChange={(e) =>
                    setBrand({ ...brand, tagline: e.target.value })
                  }
                  className="mt-1.5 w-full border border-navy/20 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                  SEO Meta Description
                </label>
                <textarea
                  rows={2}
                  required
                  value={brand.metaDescription}
                  onChange={(e) =>
                    setBrand({ ...brand, metaDescription: e.target.value })
                  }
                  className="mt-1.5 w-full border border-navy/20 px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-navy/10 pt-8">
            <h2 className="font-serif text-2xl font-semibold text-navy">
              Homepage Hero Section
            </h2>
            <div className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                  Eyebrow Label
                </label>
                <input
                  type="text"
                  required
                  value={hero.eyebrow}
                  onChange={(e) => setHero({ ...hero, eyebrow: e.target.value })}
                  className="mt-1.5 w-full border border-navy/20 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                  Hero Headline
                </label>
                <input
                  type="text"
                  required
                  value={hero.headline}
                  onChange={(e) =>
                    setHero({ ...hero, headline: e.target.value })
                  }
                  className="mt-1.5 w-full border border-navy/20 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                  Hero Description
                </label>
                <textarea
                  rows={3}
                  required
                  value={hero.description}
                  onChange={(e) =>
                    setHero({ ...hero, description: e.target.value })
                  }
                  className="mt-1.5 w-full border border-navy/20 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                    Primary CTA Label
                  </label>
                  <input
                    type="text"
                    required
                    value={hero.primaryCtaLabel}
                    onChange={(e) =>
                      setHero({ ...hero, primaryCtaLabel: e.target.value })
                    }
                    className="mt-1.5 w-full border border-navy/20 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                    Secondary CTA Label
                  </label>
                  <input
                    type="text"
                    required
                    value={hero.secondaryCtaLabel}
                    onChange={(e) =>
                      setHero({ ...hero, secondaryCtaLabel: e.target.value })
                    }
                    className="mt-1.5 w-full border border-navy/20 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end border-t border-navy/10 pt-5">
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
              Save Brand &amp; Hero
            </button>
          </div>
        </form>
      )}

      {/* TAB 2: ABOUT, VISION & MISSION */}
      {tab === "about" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            saveSetting("about", about, "About content");
          }}
          className="space-y-5 border border-navy/10 bg-white p-6 sm:p-8"
        >
          <h2 className="font-serif text-2xl font-semibold text-navy">
            About Page Content
          </h2>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
              Company Overview
            </label>
            <textarea
              rows={4}
              required
              value={about.overview}
              onChange={(e) => setAbout({ ...about, overview: e.target.value })}
              className="mt-1.5 w-full border border-navy/20 px-3.5 py-2.5 text-sm"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                Company Vision
              </label>
              <textarea
                rows={4}
                required
                value={about.vision}
                onChange={(e) => setAbout({ ...about, vision: e.target.value })}
                className="mt-1.5 w-full border border-navy/20 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                Company Mission
              </label>
              <textarea
                rows={4}
                required
                value={about.mission}
                onChange={(e) =>
                  setAbout({ ...about, mission: e.target.value })
                }
                className="mt-1.5 w-full border border-navy/20 px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
              Management Section Title
            </label>
            <input
              type="text"
              required
              value={about.managementTitle}
              onChange={(e) =>
                setAbout({ ...about, managementTitle: e.target.value })
              }
              className="mt-1.5 w-full border border-navy/20 px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
              Management Introduction
            </label>
            <textarea
              rows={3}
              required
              value={about.managementIntro}
              onChange={(e) =>
                setAbout({ ...about, managementIntro: e.target.value })
              }
              className="mt-1.5 w-full border border-navy/20 px-3.5 py-2.5 text-sm"
            />
          </div>
          <div className="flex justify-end border-t border-navy/10 pt-5">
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
              Save About Content
            </button>
          </div>
        </form>
      )}

      {/* TAB 3: CONTACT, WHATSAPP & SOCIAL */}
      {tab === "contact" && (
        <form
          onSubmit={handleSaveContactAndSocial}
          className="space-y-8 border border-navy/10 bg-white p-6 sm:p-8"
        >
          <div>
            <h2 className="font-serif text-2xl font-semibold text-navy">
              Contact &amp; WhatsApp Configuration
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                  Business Email
                </label>
                <input
                  type="email"
                  required
                  value={contact.email}
                  onChange={(e) =>
                    setContact({ ...contact, email: e.target.value })
                  }
                  className="mt-1.5 w-full border border-navy/20 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                  Phone Number
                </label>
                <input
                  type="text"
                  required
                  value={contact.phone}
                  onChange={(e) =>
                    setContact({ ...contact, phone: e.target.value })
                  }
                  className="mt-1.5 w-full border border-navy/20 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                  WhatsApp Number (digits with country code)
                </label>
                <input
                  type="text"
                  required
                  placeholder="91XXXXXXXXXX"
                  value={contact.whatsappNumber}
                  onChange={(e) =>
                    setContact({ ...contact, whatsappNumber: e.target.value })
                  }
                  className="mt-1.5 w-full border border-navy/20 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                  Default WhatsApp Message
                </label>
                <input
                  type="text"
                  required
                  value={contact.whatsappMessage}
                  onChange={(e) =>
                    setContact({ ...contact, whatsappMessage: e.target.value })
                  }
                  className="mt-1.5 w-full border border-navy/20 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                  Office Address
                </label>
                <input
                  type="text"
                  required
                  value={contact.address}
                  onChange={(e) =>
                    setContact({ ...contact, address: e.target.value })
                  }
                  className="mt-1.5 w-full border border-navy/20 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                  Working Hours
                </label>
                <input
                  type="text"
                  required
                  value={contact.workingHours}
                  onChange={(e) =>
                    setContact({ ...contact, workingHours: e.target.value })
                  }
                  className="mt-1.5 w-full border border-navy/20 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                  Google Maps Embed URL
                </label>
                <input
                  type="text"
                  value={contact.mapEmbedUrl}
                  onChange={(e) =>
                    setContact({ ...contact, mapEmbedUrl: e.target.value })
                  }
                  className="mt-1.5 w-full border border-navy/20 px-3.5 py-2.5 text-xs font-mono"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-navy/10 pt-8">
            <h2 className="font-serif text-2xl font-semibold text-navy">
              Social Media Links
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                  LinkedIn URL
                </label>
                <input
                  type="url"
                  value={social.linkedin}
                  onChange={(e) =>
                    setSocial({ ...social, linkedin: e.target.value })
                  }
                  className="mt-1.5 w-full border border-navy/20 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                  X / Twitter URL
                </label>
                <input
                  type="url"
                  value={social.twitter}
                  onChange={(e) =>
                    setSocial({ ...social, twitter: e.target.value })
                  }
                  className="mt-1.5 w-full border border-navy/20 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                  Instagram URL
                </label>
                <input
                  type="url"
                  value={social.instagram}
                  onChange={(e) =>
                    setSocial({ ...social, instagram: e.target.value })
                  }
                  className="mt-1.5 w-full border border-navy/20 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                  Facebook URL
                </label>
                <input
                  type="url"
                  value={social.facebook}
                  onChange={(e) =>
                    setSocial({ ...social, facebook: e.target.value })
                  }
                  className="mt-1.5 w-full border border-navy/20 px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end border-t border-navy/10 pt-5">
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
              Save Contact &amp; Social
            </button>
          </div>
        </form>
      )}

      {/* TAB 4: TESTIMONIALS */}
      {tab === "testimonials" && (
        <div className="grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleAddTestimonial}
            className="space-y-4 border border-navy/10 bg-white p-6 lg:col-span-5"
          >
            <h2 className="font-serif text-2xl font-semibold text-navy">
              Add Testimonial
            </h2>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                Client Name *
              </label>
              <input
                type="text"
                required
                value={newTestimonial.client_name}
                onChange={(e) =>
                  setNewTestimonial({
                    ...newTestimonial,
                    client_name: e.target.value,
                  })
                }
                className="mt-1 w-full border border-navy/20 px-3 py-2 text-sm"
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                  Role / Title
                </label>
                <input
                  type="text"
                  value={newTestimonial.client_role}
                  onChange={(e) =>
                    setNewTestimonial({
                      ...newTestimonial,
                      client_role: e.target.value,
                    })
                  }
                  className="mt-1 w-full border border-navy/20 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                  Company
                </label>
                <input
                  type="text"
                  value={newTestimonial.company_name}
                  onChange={(e) =>
                    setNewTestimonial({
                      ...newTestimonial,
                      company_name: e.target.value,
                    })
                  }
                  className="mt-1 w-full border border-navy/20 px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                Quote *
              </label>
              <textarea
                rows={4}
                required
                value={newTestimonial.quote}
                onChange={(e) =>
                  setNewTestimonial({
                    ...newTestimonial,
                    quote: e.target.value,
                  })
                }
                className="mt-1 w-full border border-navy/20 px-3 py-2 text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={isPending}
              className="inline-flex w-full items-center justify-center gap-2 bg-navy px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-gold hover:text-navy"
            >
              <Plus className="h-4 w-4" />
              Publish Testimonial
            </button>
          </form>

          <div className="space-y-4 lg:col-span-7">
            {testimonials.length === 0 ? (
              <div className="border border-navy/10 bg-white p-10 text-center text-sm text-muted">
                No testimonials yet.
              </div>
            ) : (
              testimonials.map((t) => (
                <div
                  key={t.id}
                  className="flex items-start justify-between gap-4 border border-navy/10 bg-white p-6"
                >
                  <div>
                    <p className="font-serif text-lg text-navy">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <p className="mt-3 text-xs font-semibold text-navy">
                      {t.client_name}
                      <span className="font-normal text-muted">
                        {" "}
                        · {[t.client_role, t.company_name].filter(Boolean).join(", ")}
                      </span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteTestimonial(t.id)}
                    aria-label="Delete testimonial"
                    className="shrink-0 border border-red-200 p-2 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
