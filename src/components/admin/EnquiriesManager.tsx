"use client";

import { useState, useMemo, useTransition } from "react";
import {
  Search,
  Trash2,
  Eye,
  X,
  Save,
  Loader2,
  Mail,
  Phone,
  Calendar,
  CheckCircle2,
} from "lucide-react";
import type { Enquiry, EnquiryStatus } from "@/types/database";
import { formatDate, formatDateTime } from "@/lib/utils/format";
import { deleteEnquiryAction, updateEnquiryAction } from "@/app/admin/actions";

const STATUS_OPTIONS: { value: EnquiryStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "in_progress", label: "Pending / In Progress" },
  { value: "completed", label: "Completed" },
  { value: "archived", label: "Archived" },
];

const STATUS_STYLES: Record<EnquiryStatus, string> = {
  new: "bg-gold/20 text-gold-dark border-gold/40",
  in_progress: "bg-blue-50 text-blue-700 border-blue-200",
  completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  archived: "bg-gray-100 text-gray-600 border-gray-200",
};

interface EnquiriesManagerProps {
  initialEnquiries: Enquiry[];
}

export function EnquiriesManager({ initialEnquiries }: EnquiriesManagerProps) {
  const [enquiries, setEnquiries] = useState<Enquiry[]>(initialEnquiries);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selected, setSelected] = useState<Enquiry | null>(null);
  const [editStatus, setEditStatus] = useState<EnquiryStatus>("new");
  const [editNotes, setEditNotes] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return enquiries.filter((item) => {
      const matchesStatus =
        statusFilter === "all" || item.status === statusFilter;
      const matchesQuery =
        !q ||
        item.full_name.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.phone.toLowerCase().includes(q) ||
        item.subject.toLowerCase().includes(q) ||
        (item.service_name ?? "").toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [enquiries, search, statusFilter]);

  function openDetails(enquiry: Enquiry) {
    setSelected(enquiry);
    setEditStatus(enquiry.status);
    setEditNotes(enquiry.admin_notes || "");
    setFeedback(null);
  }

  function handleSaveDetails() {
    if (!selected) return;
    setFeedback(null);

    startTransition(async () => {
      const res = await updateEnquiryAction({
        id: selected.id,
        status: editStatus,
        admin_notes: editNotes,
      });

      if (!res.success) {
        setFeedback({ type: "error", text: res.error || "Update failed." });
        return;
      }

      const updated: Enquiry = {
        ...selected,
        status: editStatus,
        admin_notes: editNotes,
        updated_at: new Date().toISOString(),
      };
      setEnquiries((prev) =>
        prev.map((item) => (item.id === updated.id ? updated : item))
      );
      setSelected(updated);
      setFeedback({ type: "success", text: "Enquiry updated successfully." });
    });
  }

  function handleDelete(id: string) {
    startTransition(async () => {
      const res = await deleteEnquiryAction(id);
      if (res.success) {
        setEnquiries((prev) => prev.filter((item) => item.id !== id));
        if (selected?.id === id) setSelected(null);
        setConfirmDeleteId(null);
      }
    });
  }

  return (
    <div className="space-y-6">
      {/* Search & Filter Toolbar */}
      <div className="flex flex-col gap-4 border border-navy/10 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, phone, subject, or service..."
            className="w-full border border-navy/15 bg-stone/50 py-2.5 pl-10 pr-4 text-sm text-navy placeholder:text-muted"
          />
        </div>
        <div className="flex items-center gap-3">
          <label htmlFor="status-filter" className="text-xs font-semibold uppercase tracking-wider text-muted">
            Status:
          </label>
          <select
            id="status-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-navy/15 bg-white px-3.5 py-2.5 text-sm text-navy"
          >
            <option value="all">All ({enquiries.length})</option>
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="border border-navy/10 bg-white shadow-xs">
        {filtered.length === 0 ? (
          <div className="p-14 text-center">
            <p className="font-serif text-2xl text-navy">No enquiries found</p>
            <p className="mt-1 text-xs text-muted">
              Try adjusting your search query or status filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-navy/10 bg-stone text-xs uppercase tracking-[0.12em] text-muted">
                <tr>
                  <th className="px-6 py-3.5 font-semibold">Client</th>
                  <th className="px-6 py-3.5 font-semibold">Contact</th>
                  <th className="px-6 py-3.5 font-semibold">Subject / Service</th>
                  <th className="px-6 py-3.5 font-semibold">Status</th>
                  <th className="px-6 py-3.5 font-semibold">Date</th>
                  <th className="px-6 py-3.5 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy/10">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-stone/50">
                    <td className="px-6 py-4 font-medium text-navy">
                      {item.full_name}
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-xs text-navy">{item.email}</p>
                      <p className="text-xs text-muted">{item.phone}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-medium text-navy">{item.subject}</p>
                      {item.service_name && (
                        <p className="text-xs text-gold-dark">{item.service_name}</p>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${
                          STATUS_STYLES[item.status]
                        }`}
                      >
                        {item.status.replace("_", " ")}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs text-muted">
                      {formatDate(item.created_at)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openDetails(item)}
                          className="inline-flex items-center gap-1 border border-navy/15 px-3 py-1.5 text-xs font-medium text-navy transition-colors hover:border-gold hover:text-gold-dark"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          View
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(item.id)}
                          aria-label="Delete enquiry"
                          className="inline-flex items-center border border-red-200 px-2.5 py-1.5 text-xs text-red-600 transition-colors hover:bg-red-50"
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

      {/* Detail Slide-Over Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex justify-end bg-navy/60 backdrop-blur-xs">
          <div className="flex h-full w-full max-w-xl flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-navy/10 px-6 py-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                  Enquiry Record
                </p>
                <h2 className="font-serif text-2xl font-semibold text-navy">
                  {selected.full_name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="p-2 text-muted hover:text-navy"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto p-6">
              <div className="grid gap-4 border border-navy/10 bg-stone p-4 text-xs sm:grid-cols-2">
                <div className="flex items-center gap-2 text-navy">
                  <Mail className="h-4 w-4 text-gold" />
                  <a href={`mailto:${selected.email}`} className="hover:underline">
                    {selected.email}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-navy">
                  <Phone className="h-4 w-4 text-gold" />
                  <a href={`tel:${selected.phone}`} className="hover:underline">
                    {selected.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-muted sm:col-span-2">
                  <Calendar className="h-4 w-4 text-gold" />
                  <span>Submitted {formatDateTime(selected.created_at)}</span>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Service Interested In
                </p>
                <p className="mt-1 text-sm font-medium text-navy">
                  {selected.service_name || "General Corporate Enquiry"}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Subject
                </p>
                <p className="mt-1 text-base font-semibold text-navy">
                  {selected.subject}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Client Message
                </p>
                <div className="mt-2 whitespace-pre-line border border-navy/10 bg-stone/60 p-4 text-sm leading-relaxed text-navy/85">
                  {selected.message}
                </div>
              </div>

              <div className="space-y-4 border-t border-navy/10 pt-6">
                <div>
                  <label
                    htmlFor="enquiry-status"
                    className="block text-xs font-semibold uppercase tracking-wider text-navy"
                  >
                    Enquiry Status
                  </label>
                  <select
                    id="enquiry-status"
                    value={editStatus}
                    onChange={(e) =>
                      setEditStatus(e.target.value as EnquiryStatus)
                    }
                    className="mt-2 w-full border border-navy/20 bg-white px-4 py-2.5 text-sm text-navy"
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="admin-notes"
                    className="block text-xs font-semibold uppercase tracking-wider text-navy"
                  >
                    Internal Admin Notes
                  </label>
                  <textarea
                    id="admin-notes"
                    rows={4}
                    value={editNotes}
                    onChange={(e) => setEditNotes(e.target.value)}
                    placeholder="Add private follow-up notes visible only to admins..."
                    className="mt-2 w-full border border-navy/20 bg-white px-4 py-2.5 text-sm text-navy"
                  />
                </div>

                {feedback && (
                  <div
                    className={`flex items-center gap-2 p-3 text-xs ${
                      feedback.type === "success"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-red-50 text-red-700"
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>{feedback.text}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-navy/10 bg-stone px-6 py-4">
              <button
                type="button"
                onClick={() => setConfirmDeleteId(selected.id)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 hover:underline"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete Enquiry
              </button>
              <button
                type="button"
                disabled={isPending}
                onClick={handleSaveDetails}
                className="inline-flex items-center gap-2 bg-navy px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-gold hover:text-navy disabled:opacity-60"
              >
                {isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {confirmDeleteId && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-navy/70 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md border border-navy/15 bg-white p-6 shadow-xl">
            <h3 className="font-serif text-2xl font-semibold text-navy">
              Confirm Deletion
            </h3>
            <p className="mt-2 text-sm text-muted">
              Are you sure you want to permanently delete this enquiry? This
              action cannot be undone.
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
                className="bg-red-600 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-red-700 disabled:opacity-60"
              >
                {isPending ? "Deleting..." : "Delete Permanently"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
