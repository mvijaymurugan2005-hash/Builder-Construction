"use client";

import { useState, useTransition, type ChangeEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  X,
  Upload,
  Loader2,
  Save,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import type { Service } from "@/types/database";
import { slugify } from "@/lib/utils/format";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import {
  deleteServiceAction,
  saveServiceAction,
  toggleServicePublishAction,
  updateServiceOrderAction,
} from "@/app/admin/actions";

interface ServicesManagerProps {
  initialServices: Service[];
}

interface ServiceFormState {
  id?: string;
  title: string;
  slug: string;
  short_description: string;
  description: string;
  image_url: string;
  featuresText: string;
  benefitsText: string;
  is_published: boolean;
  display_order: number;
}

const EMPTY_FORM: ServiceFormState = {
  title: "",
  slug: "",
  short_description: "",
  description: "",
  image_url: "/images/service-advisory.jpg",
  featuresText: "",
  benefitsText: "",
  is_published: true,
  display_order: 1,
};

export function ServicesManager({ initialServices }: ServicesManagerProps) {
  const router = useRouter();
  const [services, setServices] = useState<Service[]>(initialServices);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<ServiceFormState>(EMPTY_FORM);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function openCreate() {
    setForm({
      ...EMPTY_FORM,
      display_order: services.length + 1,
    });
    setError("");
    setModalOpen(true);
  }

  function openEdit(service: Service) {
    setForm({
      id: service.id,
      title: service.title,
      slug: service.slug,
      short_description: service.short_description,
      description: service.description,
      image_url: service.image_url || "",
      featuresText: service.features.join("\n"),
      benefitsText: service.benefits.join("\n"),
      is_published: service.is_published,
      display_order: service.display_order,
    });
    setError("");
    setModalOpen(true);
  }

  async function handleImageUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!isSupabaseConfigured()) {
      setError("Supabase Storage is not configured yet.");
      return;
    }

    setUploading(true);
    setError("");
    try {
      const supabase = createClient();
      const ext = file.name.split(".").pop() || "jpg";
      const filePath = `services/${Date.now()}-${slugify(form.title || "service")}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from("media")
        .upload(filePath, file, { upsert: true });

      if (uploadError) {
        setError(`Upload failed: ${uploadError.message}`);
        return;
      }

      const { data } = supabase.storage.from("media").getPublicUrl(filePath);
      setForm((prev) => ({ ...prev, image_url: data.publicUrl }));
    } catch {
      setError("Failed to upload image.");
    } finally {
      setUploading(false);
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    const features = form.featuresText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    const benefits = form.benefitsText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    startTransition(async () => {
      const res = await saveServiceAction({
        id: form.id,
        title: form.title,
        slug: form.slug || slugify(form.title),
        short_description: form.short_description,
        description: form.description,
        image_url: form.image_url || null,
        features,
        benefits,
        is_published: form.is_published,
        display_order: form.display_order,
      });

      if (!res.success) {
        setError(res.error || "Unable to save service.");
        return;
      }

      setModalOpen(false);
      router.refresh();
    });
  }

  function handleTogglePublish(service: Service) {
    startTransition(async () => {
      const next = !service.is_published;
      const res = await toggleServicePublishAction(service.id, next);
      if (res.success) {
        setServices((prev) =>
          prev.map((s) =>
            s.id === service.id ? { ...s, is_published: next } : s
          )
        );
      }
    });
  }

  function handleOrderChange(service: Service, delta: number) {
    const nextOrder = Math.max(0, service.display_order + delta);
    startTransition(async () => {
      const res = await updateServiceOrderAction(service.id, nextOrder);
      if (res.success) {
        setServices((prev) =>
          prev
            .map((s) =>
              s.id === service.id ? { ...s, display_order: nextOrder } : s
            )
            .sort((a, b) => a.display_order - b.display_order)
        );
      }
    });
  }

  function handleDelete(id: string) {
    startTransition(async () => {
      const res = await deleteServiceAction(id);
      if (res.success) {
        setServices((prev) => prev.filter((s) => s.id !== id));
        setConfirmDeleteId(null);
      }
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 bg-navy px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-gold hover:text-navy"
        >
          <Plus className="h-4 w-4" />
          Add New Service
        </button>
      </div>

      {/* Services List */}
      <div className="border border-navy/10 bg-white shadow-xs">
        {services.length === 0 ? (
          <div className="p-14 text-center">
            <p className="font-serif text-2xl text-navy">No services created</p>
            <p className="mt-1 text-xs text-muted">
              Add your first corporate service to publish it on the website.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-navy/10 bg-stone text-xs uppercase tracking-[0.12em] text-muted">
                <tr>
                  <th className="px-6 py-3.5 font-semibold">Order</th>
                  <th className="px-6 py-3.5 font-semibold">Service Title</th>
                  <th className="px-6 py-3.5 font-semibold">Slug</th>
                  <th className="px-6 py-3.5 font-semibold">Status</th>
                  <th className="px-6 py-3.5 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy/10">
                {services.map((service) => (
                  <tr key={service.id} className="hover:bg-stone/50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5">
                        <span className="w-6 text-xs font-semibold text-navy">
                          {service.display_order}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleOrderChange(service, -1)}
                          aria-label="Move up"
                          className="border border-navy/15 p-1 text-muted hover:text-navy"
                        >
                          <ArrowUp className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOrderChange(service, 1)}
                          aria-label="Move down"
                          className="border border-navy/15 p-1 text-muted hover:text-navy"
                        >
                          <ArrowDown className="h-3 w-3" />
                        </button>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-medium text-navy">{service.title}</p>
                      <p className="line-clamp-1 max-w-md text-xs text-muted">
                        {service.short_description}
                      </p>
                    </td>
                    <td className="px-6 py-4 font-mono text-xs text-muted">
                      /{service.slug}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        type="button"
                        onClick={() => handleTogglePublish(service)}
                        className={`inline-flex items-center gap-1.5 border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider transition-colors ${
                          service.is_published
                            ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                            : "border-gray-200 bg-gray-100 text-gray-600"
                        }`}
                      >
                        {service.is_published ? (
                          <>
                            <Eye className="h-3 w-3" />
                            Published
                          </>
                        ) : (
                          <>
                            <EyeOff className="h-3 w-3" />
                            Draft
                          </>
                        )}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(service)}
                          className="inline-flex items-center gap-1 border border-navy/15 px-3 py-1.5 text-xs font-medium text-navy hover:border-gold hover:text-gold-dark"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(service.id)}
                          aria-label="Delete service"
                          className="inline-flex items-center border border-red-200 px-2.5 py-1.5 text-xs text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/60 p-4 backdrop-blur-xs">
          <div className="flex max-h-[90vh] w-full max-w-2xl flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-navy/10 px-6 py-4">
              <h2 className="font-serif text-2xl font-semibold text-navy">
                {form.id ? "Edit Service" : "Add New Service"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 text-muted hover:text-navy"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex-1 space-y-5 overflow-y-auto p-6"
            >
              {error && (
                <div className="border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                  {error}
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                    Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => {
                      const title = e.target.value;
                      setForm((prev) => ({
                        ...prev,
                        title,
                        slug: prev.id ? prev.slug : slugify(title),
                      }));
                    }}
                    className="mt-1.5 w-full border border-navy/20 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                    URL Slug *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.slug}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, slug: slugify(e.target.value) }))
                    }
                    className="mt-1.5 w-full border border-navy/20 px-3.5 py-2.5 font-mono text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                  Short Summary *
                </label>
                <textarea
                  rows={2}
                  required
                  value={form.short_description}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      short_description: e.target.value,
                    }))
                  }
                  className="mt-1.5 w-full border border-navy/20 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                  Full Description *
                </label>
                <textarea
                  rows={4}
                  required
                  value={form.description}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, description: e.target.value }))
                  }
                  className="mt-1.5 w-full border border-navy/20 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                  Service Image URL or Upload
                </label>
                <div className="mt-1.5 flex gap-2">
                  <input
                    type="text"
                    value={form.image_url}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, image_url: e.target.value }))
                    }
                    placeholder="/images/service-advisory.jpg or https://..."
                    className="flex-1 border border-navy/20 px-3.5 py-2.5 text-sm"
                  />
                  <label className="inline-flex cursor-pointer items-center gap-1.5 border border-navy/20 bg-stone px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-navy hover:border-gold">
                    {uploading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Upload className="h-4 w-4" />
                    )}
                    Upload
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageUpload}
                    />
                  </label>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                    Key Features (one per line)
                  </label>
                  <textarea
                    rows={4}
                    value={form.featuresText}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        featuresText: e.target.value,
                      }))
                    }
                    className="mt-1.5 w-full border border-navy/20 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                    Client Benefits (one per line)
                  </label>
                  <textarea
                    rows={4}
                    value={form.benefitsText}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        benefitsText: e.target.value,
                      }))
                    }
                    className="mt-1.5 w-full border border-navy/20 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                    Display Order
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={form.display_order}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        display_order: Number(e.target.value),
                      }))
                    }
                    className="mt-1.5 w-24 border border-navy/20 px-3 py-2 text-sm"
                  />
                </div>
                <label className="mt-5 flex items-center gap-2 text-sm text-navy">
                  <input
                    type="checkbox"
                    checked={form.is_published}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        is_published: e.target.checked,
                      }))
                    }
                    className="h-4 w-4 accent-navy"
                  />
                  Publish on public website
                </label>
              </div>

              <div className="flex justify-end gap-3 border-t border-navy/10 pt-5">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="border border-navy/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-navy"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="inline-flex items-center gap-2 bg-navy px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-gold hover:text-navy disabled:opacity-60"
                >
                  {isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Save className="h-4 w-4" />
                  )}
                  Save Service
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {confirmDeleteId && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-navy/70 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md border border-navy/15 bg-white p-6 shadow-xl">
            <h3 className="font-serif text-2xl font-semibold text-navy">
              Delete Service
            </h3>
            <p className="mt-2 text-sm text-muted">
              Are you sure you want to delete this service? Linked enquiries
              will be preserved.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmDeleteId(null)}
                className="border border-navy/20 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-navy"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isPending}
                onClick={() => handleDelete(confirmDeleteId)}
                className="bg-red-600 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
