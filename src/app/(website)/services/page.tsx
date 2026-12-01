import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageCircle, Sparkles } from "lucide-react";
import { getPublishedServices, getSiteContent } from "@/lib/supabase/queries";
import { buildWhatsAppUrl } from "@/lib/utils/whatsapp";
import { FadeIn } from "@/components/ui/MotionPrimitives";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  return {
    title: "Services",
    description: `Explore corporate advisory, transformation, and institutional services delivered by ${content.brand.companyName}.`,
    alternates: { canonical: "/services" },
  };
}

export default async function ServicesPage() {
  const [content, services] = await Promise.all([
    getSiteContent(),
    getPublishedServices(),
  ]);

  return (
    <>
      {/* Page Hero */}
      <section className="bg-navy pb-20 pt-36 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[1px] w-10 bg-gold" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">
                Practice Areas
              </span>
            </div>
            <h1 className="font-serif text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl">
              Specialized Services for Complex Corporate Mandates
            </h1>
            <p className="mt-6 text-base leading-relaxed text-white/75 sm:text-lg">
              Each engagement is architected around your strategic priorities,
              led by senior principals, and measured by tangible enterprise
              value.
            </p>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="bg-stone py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {services.length === 0 ? (
            <div className="border border-navy/10 bg-white p-14 text-center">
              <p className="font-serif text-2xl text-navy">
                Services are currently being updated.
              </p>
              <p className="mt-2 text-sm text-muted">
                Please contact our advisory desk directly for a tailored
                consultation.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 bg-navy px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white"
              >
                Contact Us
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <div className="space-y-14">
              {services.map((service, idx) => {
                const waUrl = buildWhatsAppUrl(
                  content.contact.whatsappNumber,
                  content.contact.whatsappMessage,
                  service.title
                );
                const isReversed = idx % 2 === 1;

                return (
                  <FadeIn key={service.id}>
                    <article className="grid overflow-hidden border border-navy/10 bg-white shadow-sm lg:grid-cols-12">
                      {/* Image */}
                      <div
                        className={`relative min-h-[280px] bg-navy lg:col-span-5 ${
                          isReversed ? "lg:order-2" : ""
                        }`}
                      >
                        <Image
                          src={
                            service.image_url || "/images/service-advisory.jpg"
                          }
                          alt={service.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 42vw"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent" />
                        <span className="absolute left-6 top-6 border border-gold/50 bg-navy/85 px-3 py-1 text-xs font-semibold tracking-[0.2em] text-gold backdrop-blur-sm">
                          0{idx + 1}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-7 lg:p-12">
                        <div>
                          <Link
                            href={`/services/${service.slug}`}
                            className="group inline-block"
                          >
                            <h2 className="font-serif text-3xl font-semibold text-navy transition-colors group-hover:text-gold-dark">
                              {service.title}
                            </h2>
                          </Link>
                          <p className="mt-4 text-sm leading-relaxed text-navy/75 sm:text-base">
                            {service.description}
                          </p>

                          <div className="mt-8 grid gap-8 border-t border-navy/10 pt-8 sm:grid-cols-2">
                            {service.features.length > 0 && (
                              <div>
                                <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                                  Key Capabilities
                                </h3>
                                <ul className="mt-3 space-y-2.5">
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
                              <div>
                                <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                                  Client Outcomes
                                </h3>
                                <ul className="mt-3 space-y-2.5">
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

                        <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-navy/10 pt-7">
                          <Link
                            href={`/contact?service=${encodeURIComponent(service.title)}`}
                            className="inline-flex items-center gap-2 bg-navy px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-gold hover:text-navy"
                          >
                            Enquire About This Service
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 border border-navy/20 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-navy transition-colors hover:border-gold hover:text-gold-dark"
                          >
                            <MessageCircle className="h-4 w-4 text-[#25D366]" />
                            WhatsApp Enquiry
                          </a>
                          <Link
                            href={`/services/${service.slug}`}
                            className="ml-auto text-xs font-semibold uppercase tracking-[0.14em] text-muted transition-colors hover:text-navy"
                          >
                            View Details →
                          </Link>
                        </div>
                      </div>
                    </article>
                  </FadeIn>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
