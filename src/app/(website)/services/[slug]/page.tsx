import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { getServiceBySlug, getSiteContent } from "@/lib/supabase/queries";
import { buildWhatsAppUrl } from "@/lib/utils/whatsapp";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: service.title,
    description: service.short_description,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const [service, content] = await Promise.all([
    getServiceBySlug(slug),
    getSiteContent(),
  ]);

  if (!service) {
    notFound();
  }

  const waUrl = buildWhatsAppUrl(
    content.contact.whatsappNumber,
    content.contact.whatsappMessage,
    service.title
  );

  return (
    <>
      <section className="bg-navy pb-20 pt-36 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Link
            href="/services"
            className="mb-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold hover:text-gold-light"
          >
            <ArrowLeft className="h-4 w-4" />
            All Services
          </Link>
          <div className="max-w-3xl">
            <h1 className="font-serif text-4xl font-medium leading-tight sm:text-5xl">
              {service.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-white/75 sm:text-lg">
              {service.short_description}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-navy/10 bg-navy">
                <Image
                  src={service.image_url || "/images/service-advisory.jpg"}
                  alt={service.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>

              <div className="mt-10">
                <h2 className="font-serif text-3xl font-semibold text-navy">
                  Practice Overview
                </h2>
                <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-navy/80">
                  {service.description}
                </p>
              </div>

              <div className="mt-12 grid gap-8 border-t border-navy/10 pt-10 sm:grid-cols-2">
                {service.features.length > 0 && (
                  <div className="border border-navy/10 bg-stone p-7">
                    <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                      Key Capabilities
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {service.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm text-navy/80"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {service.benefits.length > 0 && (
                  <div className="border border-navy/10 bg-stone p-7">
                    <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                      Strategic Benefits
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {service.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-2.5 text-sm text-navy/80"
                        >
                          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Sticky Consultation Sidebar */}
            <aside className="lg:col-span-5">
              <div className="sticky top-28 border border-navy/10 bg-navy p-8 text-white sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                  Initiate a Mandate
                </p>
                <h3 className="mt-3 font-serif text-3xl font-medium">
                  Discuss {service.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-white/70">
                  Connect directly with our senior principals to evaluate how
                  this practice can be tailored to your organization&apos;s
                  objectives.
                </p>

                <div className="mt-8 space-y-4">
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="flex w-full items-center justify-center gap-2 bg-gold px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-navy transition-colors hover:bg-gold-light"
                  >
                    Request a Consultation
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 border border-white/25 px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:border-gold hover:text-gold"
                  >
                    <MessageCircle className="h-4 w-4 text-[#25D366]" />
                    Chat on WhatsApp
                  </a>
                </div>

                <div className="mt-8 border-t border-white/10 pt-6 text-xs text-white/60">
                  <p>Direct Line: {content.contact.phone}</p>
                  <p className="mt-1">Email: {content.contact.email}</p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
