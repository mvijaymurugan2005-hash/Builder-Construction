import { getAllEnquiriesAdmin } from "@/lib/supabase/queries";
import { EnquiriesManager } from "@/components/admin/EnquiriesManager";

export default async function AdminEnquiriesPage() {
  const enquiries = await getAllEnquiriesAdmin();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-navy">
          Enquiry Management
        </h1>
        <p className="mt-1 text-sm text-muted">
          Review incoming client consultations, update engagement status, and
          record internal notes.
        </p>
      </div>
      <EnquiriesManager initialEnquiries={enquiries} />
    </div>
  );
}
