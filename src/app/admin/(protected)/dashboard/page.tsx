import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock,
  Inbox,
  Sparkles,
} from "lucide-react";
import { getDashboardMetrics } from "@/lib/supabase/queries";
import { formatDate } from "@/lib/utils/format";

const STATUS_BADGES: Record<string, string> = {
  new: "bg-gold/20 text-gold-dark border-gold/40",
  in_progress: "bg-blue-50 text-blue-700 border-blue-200",
  completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  archived: "bg-gray-100 text-gray-600 border-gray-200",
};

export default async function AdminDashboardPage() {
  const { metrics, recentEnquiries } = await getDashboardMetrics();

  const kpis = [
    {
      label: "Total Enquiries",
      value: metrics.totalEnquiries,
      icon: Inbox,
      accent: "text-navy",
    },
    {
      label: "New Enquiries",
      value: metrics.newEnquiries,
      icon: Sparkles,
      accent: "text-gold-dark",
    },
    {
      label: "Pending / In Progress",
      value: metrics.pendingEnquiries,
      icon: Clock,
      accent: "text-blue-700",
    },
    {
      label: "Completed",
      value: metrics.completedEnquiries,
      icon: CheckCircle2,
      accent: "text-emerald-700",
    },
    {
      label: "Total Services",
      value: `${metrics.publishedServices} / ${metrics.totalServices}`,
      icon: Briefcase,
      accent: "text-navy",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-navy">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-sm text-muted">
            Monitor incoming client enquiries, practice areas, and website
            operations.
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/admin/services"
            className="border border-navy/20 bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy transition-colors hover:border-gold hover:text-gold-dark"
          >
            Manage Services
          </Link>
          <Link
            href="/admin/enquiries"
            className="bg-navy px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-gold hover:text-navy"
          >
            View Enquiries
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="border border-navy/10 bg-white p-6 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                  {kpi.label}
                </p>
                <Icon className="h-4 w-4 text-gold" />
              </div>
              <p className={`mt-4 font-serif text-3xl font-semibold ${kpi.accent}`}>
                {kpi.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Recent Enquiries Table */}
      <div className="border border-navy/10 bg-white shadow-xs">
        <div className="flex items-center justify-between border-b border-navy/10 px-6 py-5">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-navy">
              Recent Enquiries
            </h2>
            <p className="text-xs text-muted">
              Latest submissions received from the public contact form.
            </p>
          </div>
          <Link
            href="/admin/enquiries"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark hover:text-navy"
          >
            View All
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {recentEnquiries.length === 0 ? (
          <div className="p-12 text-center">
            <p className="font-serif text-xl text-navy">No enquiries yet</p>
            <p className="mt-1 text-xs text-muted">
              New client submissions will appear here automatically.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-navy/10 bg-stone text-xs uppercase tracking-[0.12em] text-muted">
                <tr>
                  <th className="px-6 py-3.5 font-semibold">Client</th>
                  <th className="px-6 py-3.5 font-semibold">Service / Subject</th>
                  <th className="px-6 py-3.5 font-semibold">Status</th>
                  <th className="px-6 py-3.5 font-semibold">Received</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy/10">
                {recentEnquiries.map((enquiry) => (
                  <tr key={enquiry.id} className="hover:bg-stone/50">
                    <td className="px-6 py-4">
                      <p className="font-medium text-navy">{enquiry.full_name}</p>
                      <p className="text-xs text-muted">{enquiry.email}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-medium text-navy">{enquiry.subject}</p>
                      {enquiry.service_name && (
                        <p className="text-xs text-gold-dark">
                          {enquiry.service_name}
                        </p>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${
                          STATUS_BADGES[enquiry.status] || STATUS_BADGES.new
                        }`}
                      >
                        {enquiry.status.replace("_", " ")}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs text-muted">
                      {formatDate(enquiry.created_at)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
