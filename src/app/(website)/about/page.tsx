import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Compass, Eye, Target } from "lucide-react";
import { getSiteContent } from "@/lib/supabase/queries";
import { COMPANY_ACHIEVEMENTS, CORE_VALUES } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/MotionPrimitives";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  return {
    title: "About Us",
    description: `Learn about ${content.brand.companyName}, our vision, mission, core values, executive leadership, and corporate achievements.`,
    alternates: { canonical: "/about" },
  };
}

export default async function AboutPage() {
  const content = await getSiteContent();
  const { about, brand, stats } = content;

  return (
    <>
      {/* Page Hero */}
      <section className="bg-navy pb-20 pt-36 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[1px] w-10 bg-gold" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">
                About {brand.companyName}
              </span>
            </div>
            <h1 className="font-serif text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl">
              Institutional Counsel Rooted in Integrity &amp; Precision
            </h1>
            <p className="mt-6 text-base leading-relaxed text-white/75 sm:text-lg">
              {brand.tagline}
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview + Executive Photography */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <FadeIn className="lg:col-span-6">
              <SectionHeading
                eyebrow="Company Overview"
                title="A Trusted Partner for Ambitious Organizations"
              />
              <p className="mt-6 text-base leading-relaxed text-navy/75">
                {about.overview}
              </p>
              <div className="mt-10 grid grid-cols-2 gap-6 border-t border-navy/10 pt-8">
                {stats.slice(0, 2).map((stat) => (
                  <div key={stat.label}>
                    <p className="font-serif text-3xl font-semibold text-gold-dark sm:text-4xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-[0.14em] text-muted">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-navy/10 bg-navy shadow-lg">
                <Image
                  src={about.imageUrl || "/images/about-boardroom.jpg"}
                  alt={`${brand.companyName} Executive Office`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-stone py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <FadeIn>
              <div className="h-full border border-navy/10 bg-white p-10">
                <div className="flex h-12 w-12 items-center justify-center border border-gold/40 bg-navy text-gold">
                  <Eye className="h-5 w-5" />
                </div>
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                  Forward Direction
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-navy">
                  Our Vision
                </h2>
                <p className="mt-4 text-base leading-relaxed text-navy/75">
                  {about.vision}
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.08}>
              <div className="h-full border border-navy/10 bg-white p-10">
                <div className="flex h-12 w-12 items-center justify-center border border-gold/40 bg-navy text-gold">
                  <Target className="h-5 w-5" />
                </div>
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                  Daily Mandate
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-navy">
                  Our Mission
                </h2>
                <p className="mt-4 text-base leading-relaxed text-navy/75">
                  {about.mission}
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-navy py-24 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Guiding Principles"
            title="Our Core Values"
            description="The non-negotiable standards that govern our client relationships, analytical rigor, and corporate culture."
            theme="dark"
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val, idx) => (
              <FadeIn key={val.title} delay={idx * 0.06}>
                <div className="h-full border border-white/10 bg-charcoal p-8">
                  <Compass className="h-5 w-5 text-gold" />
                  <h3 className="mt-5 font-serif text-2xl font-medium text-white">
                    {val.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">
                    {val.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Management Introduction */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Governance & Stewardship"
                title={about.managementTitle}
              />
            </div>
            <div className="lg:col-span-7">
              <p className="text-base leading-relaxed text-navy/75 sm:text-lg">
                {about.managementIntro}
              </p>
              <div className="mt-8 grid gap-6 border-t border-navy/10 pt-8 sm:grid-cols-3">
                {[
                  {
                    role: "Managing Partner",
                    focus: "Corporate Strategy & Board Advisory",
                  },
                  {
                    role: "Senior Principal",
                    focus: "Operational Excellence & Turnarounds",
                  },
                  {
                    role: "Director of Capital",
                    focus: "Transaction Readiness & Governance",
                  },
                ].map((leader) => (
                  <div
                    key={leader.role}
                    className="border border-navy/10 bg-stone p-5"
                  >
                    <p className="font-serif text-lg font-semibold text-navy">
                      {leader.role}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {leader.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Achievements */}
      <section className="border-t border-navy/10 bg-stone py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Milestones"
            title="Company Achievements"
            description="Selected institutional milestones reflecting our commitment to enduring client value."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {COMPANY_ACHIEVEMENTS.map((item, idx) => (
              <FadeIn key={item.year} delay={idx * 0.06}>
                <div className="h-full border border-navy/10 bg-white p-8">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-3xl font-semibold text-gold-dark">
                      {item.year}
                    </span>
                    <Award className="h-5 w-5 text-gold" />
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy/70">
                    {item.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>

          <div className="mt-16 flex flex-col items-center justify-between gap-6 border border-navy/10 bg-navy p-10 text-white sm:flex-row">
            <div>
              <h3 className="font-serif text-2xl font-medium">
                Explore how we can support your leadership agenda.
              </h3>
              <p className="mt-1 text-sm text-white/70">
                Schedule an introductory consultation with our advisory partners.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 bg-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-navy transition-colors hover:bg-gold-light"
            >
              Contact Us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
