import {
  getAllTestimonialsAdmin,
  getSiteContent,
} from "@/lib/supabase/queries";
import { ContentManager } from "@/components/admin/ContentManager";

export default async function AdminContentPage() {
  const [content, testimonials] = await Promise.all([
    getSiteContent(),
    getAllTestimonialsAdmin(),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-navy">
          Website Content Management
        </h1>
        <p className="mt-1 text-sm text-muted">
          Update company branding, homepage headlines, vision &amp; mission,
          contact information, WhatsApp number, social links, and client
          testimonials.
        </p>
      </div>
      <ContentManager
        initialContent={content}
        initialTestimonials={testimonials}
      />
    </div>
  );
}
