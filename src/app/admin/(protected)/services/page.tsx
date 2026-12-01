import { getAllServicesAdmin } from "@/lib/supabase/queries";
import { ServicesManager } from "@/components/admin/ServicesManager";

export default async function AdminServicesPage() {
  const services = await getAllServicesAdmin();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-navy">
          Services Management
        </h1>
        <p className="mt-1 text-sm text-muted">
          Create, edit, publish, reorder, and upload imagery for your corporate
          practice areas.
        </p>
      </div>
      <ServicesManager initialServices={services} />
    </div>
  );
}
