import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
} from "lucide-react";
import {
  getPublishedServices,
  getPublishedTestimonials,
  getSiteContent,
} from "@/lib/supabase/queries";
import { WHY_CHOOSE_US, WORKING_PROCESS } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { buildWhatsAppUrl } from "@/lib/utils/whatsapp";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  return {
    title: `${content.brand.companyName} | ${content.brand.tagline}`,
    description: content.brand.metaDescription,
    alternates: { canonical: "/" },
  };
}

export default async function HomePage() {
  const [content, services, testimonials] = await Promise.all([
    getSiteContent(),
    getPublishedServices(),
    getPublishedTestimonials(),
  ]);

  const { hero, stats, about, contact } = content;
  const featuredServices = services.slice(0, 4);
  const whatsappHref = buildWhatsAppUrl(
    contact.whatsappNumber,
    contact.whatsappMessage
  );

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative flex min-h-[90vh] items-center overflow-hidden bg-navy pt-20">
        <div className="absolute inset-0">
          <Image
            src={hero.imageUrl || "/images/hero-corporate.jpg"}
            alt={content.brand.companyName}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/55" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-navy to-transparent" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
          <div className="max-w-3xl">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[1px] w-10 bg-gold" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.26em] text-gold">
                {hero.eyebrow}
              </span>
            </div>

            <h1 className="font-serif text-4xl font-medium leading-[1.08] text-white sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
              {hero.headline}
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
              {hero.description}
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2.5 bg-gold px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-navy transition-colors hover:bg-gold-light"
              >
                {hero.primaryCtaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2.5 border border-white/25 bg-white/5 px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm transition-colors hover:border-gold hover:text-gold"
              >
                {hero.secondaryCtaLabel}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. COMPANY STATISTICS SECTION */}
      <section className="border-y border-white/10 bg-charcoal py-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-12">
            {stats.map((stat, idx) => (
              <FadeIn
                key={`${stat.label}-${idx}`}
                delay={idx * 0.06}
                className="border-l border-gold/30 pl-6"
              >
                <p className="font-serif text-4xl font-semibold text-gold sm:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-white/70">
                  {stat.label}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED SERVICES */}
      <section className="bg-stone py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Our Practice Areas"
              title="Bespoke Corporate Solutions"
              description="Tailored advisory and operational mandates engineered for institutional resilience and measurable commercial performance."
            />
            <Link
              href="/services"
              className="inline-flex items-center gap-2 border-b border-navy pb-1 text-xs font-semibold uppercase tracking-[0.18em] text-navy transition-colors hover:border-gold hover:text-gold-dark"
            >
              View All Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {featuredServices.map((service, idx) => (
              <FadeIn key={service.id} delay={idx * 0.08}>
                <article className="group flex h-full flex-col overflow-hidden border border-navy/10 bg-white transition-all duration-300 hover:border-gold/60 hover:shadow-xl">
                  <div className="relative h-64 w-full overflow-hidden bg-navy">
                    <Image
                      src={service.image_url || "/images/service-advisory.jpg"}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
                    <span className="absolute bottom-4 left-6 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                      0{idx + 1}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-8">
                    <h3 className="font-serif text-2xl font-semibold text-navy transition-colors group-hover:text-gold-dark">
                      {service.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-navy/70">
                      {service.short_description}
                    </p>
                    {service.features.length > 0 && (
                      <ul className="mt-6 space-y-2 border-t border-navy/10 pt-5">
                        {service.features.slice(0, 2).map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2.5 text-xs text-navy/75"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className="mt-7 flex items-center justify-between pt-2">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-navy transition-colors hover:text-gold-dark"
                      >
                        Explore Practice
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>
                      <Link
                        href={`/contact?service=${encodeURIComponent(service.title)}`}
                        className="text-xs font-medium text-muted transition-colors hover:text-navy"
                      >
                        Enquire
                      </Link>
                    </div>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 4. COMPANY INTRODUCTION */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <FadeIn className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-navy/10 bg-navy">
                <Image
                  src={about.imageUrl || "/images/about-boardroom.jpg"}
                  alt="Executive Boardroom"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute bottom-0 left-0 border-t border-r border-gold/40 bg-navy/95 px-6 py-4 backdrop-blur-sm">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                    Institutional Standard
                  </p>
                  <p className="mt-1 font-serif text-lg text-white">
                    Discretion. Precision. Accountability.
                  </p>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="lg:col-span-6">
              <SectionHeading
                eyebrow="About Our Firm"
                title="Built for Leaders Navigating Defining Decisions"
              />
              <p className="mt-6 text-base leading-relaxed text-navy/75">
                {about.overview}
              </p>
              <div className="mt-8 grid gap-6 border-t border-navy/10 pt-8 sm:grid-cols-2">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-navy">
                    Our Vision
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy/70">
                    {about.vision}
                  </p>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-navy">
                    Our Mission
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy/70">
                    {about.mission}
                  </p>
                </div>
              </div>
              <div className="mt-10">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2.5 border border-navy bg-navy px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:border-gold hover:bg-gold hover:text-navy"
                >
                  Discover Our Firm
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US */}
      <section className="bg-navy py-24 text-white lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="The Institutional Advantage"
            title="Why Enterprises Partner With Us"
            description="Our engagement model is engineered around senior accountability, analytical depth, and unwavering discretion."
            theme="dark"
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((item, idx) => (
              <FadeIn key={item.title} delay={idx * 0.07}>
                <div className="flex h-full flex-col border border-white/10 bg-charcoal p-8 transition-colors hover:border-gold/50">
                  <div className="flex h-10 w-10 items-center justify-center border border-gold/40 text-gold">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 font-serif text-2xl font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">
                    {item.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OUR WORKING PROCESS */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Methodology"
            title="Our Working Process"
            description="A disciplined four-stage framework ensuring clarity from initial mandate through measurable value realization."
            align="center"
          />

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {WORKING_PROCESS.map((stage, idx) => (
              <FadeIn key={stage.step} delay={idx * 0.08}>
                <div className="relative h-full border-t-2 border-gold/60 bg-stone p-8">
                  <span className="font-serif text-4xl font-semibold text-gold/80">
                    {stage.step}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-navy">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy/70">
                    {stage.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CUSTOMER TESTIMONIALS */}
      {testimonials.length > 0 && (
        <section className="border-t border-navy/10 bg-stone py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <SectionHeading
              eyebrow="Client Perspectives"
              title="Trusted by Executive Leadership"
              description="Selected reflections from founders, managing directors, and institutional boards we have advised."
              align="center"
            />

            <div className="mt-16 grid gap-8 lg:grid-cols-3">
              {testimonials.slice(0, 3).map((item, idx) => (
                <FadeIn key={item.id} delay={idx * 0.08}>
                  <blockquote className="flex h-full flex-col justify-between border border-navy/10 bg-white p-8 shadow-sm">
                    <div>
                      <div
                        className="flex gap-1 text-gold"
                        aria-label={`${item.rating} out of 5 stars`}
                      >
                        {Array.from({ length: item.rating }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-4 w-4 fill-gold text-gold"
                          />
                        ))}
                      </div>
                      <p className="mt-6 font-serif text-xl leading-relaxed text-navy">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>
                    <footer className="mt-8 border-t border-navy/10 pt-5">
                      <p className="text-sm font-semibold text-navy">
                        {item.client_name}
                      </p>
                      <p className="mt-0.5 text-xs text-muted">
                        {[item.client_role, item.company_name]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    </footer>
                  </blockquote>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. CALL-TO-ACTION BANNER */}
      <section className="relative overflow-hidden bg-navy py-20 text-white lg:py-24">
        <div className="absolute inset-0 opacity-15">
          <div className="h-full w-full bg-[radial-gradient(circle_at_top_right,#C6A15B,transparent_55%)]" />
        </div>
        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-10 px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Begin a Confidential Conversation
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-white sm:text-4xl lg:text-5xl">
              Ready to Elevate Your Next Strategic Mandate?
            </h2>
            <p className="mt-4 text-base text-white/70">
              Speak directly with our advisory desk to discuss your objectives,
              timeline, and tailored engagement scope.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-gold px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-navy transition-colors hover:bg-gold-light"
            >
              Submit an Enquiry
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-white/25 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:border-gold hover:text-gold"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Desk
            </a>
          </div>
        </div>
      </section>

      {/* 9. CONTACT INFORMATION STRIP */}
      <section className="border-t border-navy/10 bg-white py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="flex items-start gap-4 border border-navy/10 bg-stone p-6">
              <Phone className="mt-1 h-5 w-5 shrink-0 text-gold" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                  Direct Telephone
                </p>
                <a
                  href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                  className="mt-1 block font-serif text-xl font-semibold text-navy hover:text-gold-dark"
                >
                  {contact.phone}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4 border border-navy/10 bg-stone p-6">
              <Mail className="mt-1 h-5 w-5 shrink-0 text-gold" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                  Corporate Email
                </p>
                <a
                  href={`mailto:${contact.email}`}
                  className="mt-1 block font-serif text-xl font-semibold text-navy hover:text-gold-dark"
                >
                  {contact.email}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4 border border-navy/10 bg-stone p-6">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                  Office Address
                </p>
                <p className="mt-1 text-sm leading-relaxed text-navy/80">
                  {contact.address}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
