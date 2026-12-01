import type { Metadata } from "next";
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { getPublishedServices, getSiteContent } from "@/lib/supabase/queries";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { buildWhatsAppUrl } from "@/lib/utils/whatsapp";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  return {
    title: "Contact Us",
    description: `Connect with ${content.brand.companyName} to schedule a consultation or submit a corporate enquiry.`,
    alternates: { canonical: "/contact" },
  };
}

interface ContactPageProps {
  searchParams: Promise<{ service?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const [{ service }, content, services] = await Promise.all([
    searchParams,
    getSiteContent(),
    getPublishedServices(),
  ]);

  const { contact, social } = content;
  const waHref = buildWhatsAppUrl(
    contact.whatsappNumber,
    contact.whatsappMessage,
    service
  );

  const socialItems = [
    { label: "LinkedIn", href: social.linkedin },
    { label: "X / Twitter", href: social.twitter },
    { label: "Instagram", href: social.instagram },
    { label: "Facebook", href: social.facebook },
  ].filter((item) => Boolean(item.href));

  return (
    <>
      {/* Page Hero */}
      <section className="bg-navy pb-20 pt-36 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[1px] w-10 bg-gold" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">
                Direct Advisory Desk
              </span>
            </div>
            <h1 className="font-serif text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl">
              Initiate a Confidential Consultation
            </h1>
            <p className="mt-6 text-base leading-relaxed text-white/75 sm:text-lg">
              Share your objectives with our team. All enquiries are handled
              with strict confidentiality and reviewed directly by our senior
              office.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="bg-stone py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Enquiry Form */}
            <div className="border border-navy/10 bg-white p-8 shadow-sm sm:p-12 lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                Enquiry Form
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-navy">
                Send Us a Message
              </h2>
              <p className="mt-2 text-sm text-muted">
                Fields marked with * are required. Our desk typically responds
                within one business day.
              </p>
              <div className="mt-8">
                <EnquiryForm services={services} initialService={service} />
              </div>
            </div>

            {/* Contact Details Sidebar */}
            <div className="space-y-6 lg:col-span-5">
              <div className="border border-navy/10 bg-navy p-8 text-white sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                  Corporate Office
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium">
                  Contact Information
                </h2>

                <ul className="mt-8 space-y-6 text-sm">
                  <li className="flex items-start gap-4">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                    <div>
                      <p className="text-xs uppercase tracking-[0.14em] text-white/50">
                        Telephone
                      </p>
                      <a
                        href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                        className="mt-1 block text-base text-white hover:text-gold"
                      >
                        {contact.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                    <div>
                      <p className="text-xs uppercase tracking-[0.14em] text-white/50">
                        Business Email
                      </p>
                      <a
                        href={`mailto:${contact.email}`}
                        className="mt-1 block text-base text-white hover:text-gold"
                      >
                        {contact.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#25D366]" />
                    <div>
                      <p className="text-xs uppercase tracking-[0.14em] text-white/50">
                        WhatsApp Desk
                      </p>
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1.5 text-base text-gold hover:text-gold-light"
                      >
                        Start Instant Chat
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                    <div>
                      <p className="text-xs uppercase tracking-[0.14em] text-white/50">
                        Address
                      </p>
                      <p className="mt-1 leading-relaxed text-white/85">
                        {contact.address}
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                    <div>
                      <p className="text-xs uppercase tracking-[0.14em] text-white/50">
                        Working Hours
                      </p>
                      <p className="mt-1 leading-relaxed text-white/85">
                        {contact.workingHours}
                      </p>
                    </div>
                  </li>
                </ul>

                {socialItems.length > 0 && (
                  <div className="mt-8 border-t border-white/10 pt-6">
                    <p className="text-xs uppercase tracking-[0.16em] text-white/50">
                      Connect Online
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      {socialItems.map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 border border-white/15 px-3 py-1.5 text-xs text-white/80 transition-colors hover:border-gold hover:text-gold"
                        >
                          {item.label}
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Google Maps Embed */}
              {contact.mapEmbedUrl && (
                <div className="overflow-hidden border border-navy/10 bg-white">
                  <iframe
                    src={contact.mapEmbedUrl}
                    title="Office Location Map"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-64 w-full border-0"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
