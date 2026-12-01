import type { Service, SiteContent, Testimonial } from "@/types/database";

/**
 * Configurable placeholder defaults.
 * All values below are automatically overridden by Supabase `site_settings`,
 * `services`, and `testimonials` once connected and edited via Admin Dashboard.
 */
export const DEFAULT_SITE_CONTENT: SiteContent = {
  brand: {
    companyName: "Aurelia Advisory Group",
    shortName: "AURELIA",
    tagline: "Strategic Corporate Excellence & Institutional Advisory",
    metaDescription:
      "Aurelia Advisory Group delivers bespoke corporate strategy, operational transformation, and executive advisory services for ambitious enterprises.",
  },
  hero: {
    eyebrow: "CORPORATE ADVISORY & INSTITUTIONAL SOLUTIONS",
    headline: "Enduring Strategy for Market-Defining Enterprises",
    description:
      "We partner with founders, boards, and institutional leaders to architect resilient growth strategies, streamline complex operations, and unlock long-term enterprise value.",
    primaryCtaLabel: "Contact Us",
    secondaryCtaLabel: "Explore Services",
    imageUrl: "/images/hero-corporate.jpg",
  },
  about: {
    overview:
      "Founded on the principles of analytical rigor, discretion, and measurable execution, Aurelia Advisory Group serves established enterprises and high-growth organizations across key commercial sectors. Our multidisciplinary partners combine global institutional experience with deep regional insight.",
    vision:
      "To be the most trusted strategic partner for forward-looking enterprises, setting the benchmark for governance, clarity, and sustainable commercial impact.",
    mission:
      "To deliver bespoke corporate solutions grounded in precision, integrity, and disciplined execution—enabling our clients to navigate complexity with confidence.",
    managementTitle: "Executive Leadership",
    managementIntro:
      "Our firm is led by senior principals with decades of combined leadership across corporate finance, institutional governance, and operational transformation. Every engagement receives direct partner-level oversight from initial mandate through final delivery.",
    imageUrl: "/images/about-boardroom.jpg",
  },
  contact: {
    email: "contact@yourcompany.com",
    phone: "+91 00000 00000",
    whatsappNumber:
      process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "91XXXXXXXXXX",
    whatsappMessage:
      "Hello, I would like to schedule a corporate consultation.",
    address:
      "Suite 400, Executive Tower, Financial District, Business City 000000",
    workingHours:
      "Monday – Friday: 9:00 AM – 6:30 PM | Saturday: By Appointment",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509374!2d144.9537353153167!3d-37.816279742021665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDQ4JzU4LjYiUyAxNDTCsDU3JzEzLjQiRQ!5e0!3m2!1sen!2s!4v1610000000000!5m2!1sen!2s",
  },
  social: {
    linkedin: "https://linkedin.com/company/your-company",
    twitter: "https://x.com/your-company",
    instagram: "https://instagram.com/your-company",
    facebook: "",
  },
  stats: [
    { value: "15+", label: "Years of Corporate Excellence" },
    { value: "240+", label: "Enterprise Mandates Delivered" },
    { value: "98%", label: "Client Retention Rate" },
    { value: "12", label: "Industry Verticals Served" },
  ],
};

export const DEFAULT_SERVICES: Service[] = [
  {
    id: "default-1",
    title: "Corporate Strategy & Advisory",
    slug: "corporate-strategy-advisory",
    short_description:
      "Board-level strategic planning, market expansion roadmaps, and competitive positioning for sustainable growth.",
    description:
      "We work alongside executive teams and boards to define clear, actionable multi-year strategies. From market entry analysis and portfolio optimization to commercial turnaround planning, our advisory practice translates ambiguity into decisive competitive advantage.",
    image_url: "/images/service-advisory.jpg",
    features: [
      "Comprehensive market & competitive intelligence",
      "Multi-year strategic growth roadmaps",
      "Board presentation & stakeholder alignment",
      "KPI architecture & quarterly governance reviews",
    ],
    benefits: [
      "Accelerated entry into high-margin markets",
      "Disciplined capital and resource allocation",
      "Clear executive alignment across business units",
    ],
    is_published: true,
    display_order: 1,
    created_at: "2026-01-01T00:00:00.000Z",
    updated_at: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "default-2",
    title: "Operational Excellence & Transformation",
    slug: "operational-excellence-transformation",
    short_description:
      "End-to-end organizational design, process optimization, and performance systems that elevate enterprise efficiency.",
    description:
      "Modern enterprises require agile, resilient operating models. We diagnose structural bottlenecks across supply chain, finance, and commercial delivery, implementing measurable process frameworks that protect margins and scale effortlessly.",
    image_url: "/images/service-operations.jpg",
    features: [
      "Operating model & workflow diagnostics",
      "Cost structure & margin optimization",
      "Digital systems integration roadmap",
      "Change management & executive coaching",
    ],
    benefits: [
      "Measurable reduction in operational friction",
      "Improved cross-functional accountability",
      "Scalable infrastructure ready for expansion",
    ],
    is_published: true,
    display_order: 2,
    created_at: "2026-01-01T00:00:00.000Z",
    updated_at: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "default-3",
    title: "Capital Structuring & Transaction Support",
    slug: "capital-structuring-transaction-support",
    short_description:
      "Commercial due diligence, valuation readiness, and strategic transaction advisory for pivotal corporate milestones.",
    description:
      "Whether preparing for institutional investment, strategic partnerships, or mergers and acquisitions, our transaction team ensures your financial narrative, governance documentation, and commercial positioning meet the highest institutional standards.",
    image_url: "/images/service-capital.jpg",
    features: [
      "Investment readiness & financial modeling",
      "Commercial & operational due diligence",
      "Partner & counterparty evaluation",
      "Post-transaction integration planning",
    ],
    benefits: [
      "Stronger valuation positioning with stakeholders",
      "Reduced execution risk during complex deals",
      "Seamless post-merger operational continuity",
    ],
    is_published: true,
    display_order: 3,
    created_at: "2026-01-01T00:00:00.000Z",
    updated_at: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "default-4",
    title: "Governance, Risk & Compliance",
    slug: "governance-risk-compliance",
    short_description:
      "Institutional risk frameworks, regulatory readiness, and corporate governance structures built for long-term resilience.",
    description:
      "Sustained enterprise value depends on sound governance. We assist leadership teams in establishing transparent reporting protocols, enterprise risk registers, and internal audit readiness that inspire confidence among regulators, lenders, and clients.",
    image_url: "/images/about-boardroom.jpg",
    features: [
      "Enterprise risk assessment & mitigation",
      "Board charter & committee structuring",
      "Regulatory compliance gap analysis",
      "Internal controls & reporting frameworks",
    ],
    benefits: [
      "Enhanced institutional trust and credibility",
      "Proactive protection against regulatory exposure",
      "Decision-ready visibility for senior leadership",
    ],
    is_published: true,
    display_order: 4,
    created_at: "2026-01-01T00:00:00.000Z",
    updated_at: "2026-01-01T00:00:00.000Z",
  },
];

export const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: "default-t1",
    client_name: "Vikram Mehta",
    client_role: "Managing Director",
    company_name: "Meridian Industrial Holdings",
    quote:
      "Their strategic clarity and disciplined execution transformed how our board approaches regional expansion. Every recommendation was backed by rigorous commercial analysis.",
    rating: 5,
    is_published: true,
    display_order: 1,
    created_at: "2026-01-01T00:00:00.000Z",
    updated_at: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "default-t2",
    client_name: "Elena Rostova",
    client_role: "Chief Operating Officer",
    company_name: "Northstar Logistics Group",
    quote:
      "A rare advisory partner that stays accountable beyond the presentation deck. Their operational framework delivered measurable margin improvement within two quarters.",
    rating: 5,
    is_published: true,
    display_order: 2,
    created_at: "2026-01-01T00:00:00.000Z",
    updated_at: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "default-t3",
    client_name: "Tariq Al-Mansoor",
    client_role: "Chairman",
    company_name: "Crestline Capital Ventures",
    quote:
      "Discreet, thorough, and genuinely invested in long-term outcomes. Their transaction readiness work positioned our group with remarkable institutional credibility.",
    rating: 5,
    is_published: true,
    display_order: 3,
    created_at: "2026-01-01T00:00:00.000Z",
    updated_at: "2026-01-01T00:00:00.000Z",
  },
];

export const WHY_CHOOSE_US = [
  {
    title: "Partner-Led Execution",
    description:
      "Every mandate is personally led by senior principals rather than delegated to junior teams, ensuring institutional judgment at every milestone.",
  },
  {
    title: "Measurable Commercial Impact",
    description:
      "We anchor every engagement to concrete financial and operational benchmarks—prioritizing real outcomes over theoretical frameworks.",
  },
  {
    title: "Absolute Discretion",
    description:
      "Board-level confidentiality and disciplined information governance protect your sensitive commercial initiatives at all times.",
  },
  {
    title: "Bespoke Architecture",
    description:
      "No off-the-shelf templates. Every strategy and operational model is tailored to your balance sheet, industry dynamics, and leadership culture.",
  },
];

export const WORKING_PROCESS = [
  {
    step: "01",
    title: "Discovery & Mandate Alignment",
    description:
      "Confidential executive consultation to define commercial objectives, constraints, and success criteria.",
  },
  {
    step: "02",
    title: "Diagnostic & Strategic Architecture",
    description:
      "Deep-dive operational, financial, and market analysis leading to a structured, board-ready roadmap.",
  },
  {
    step: "03",
    title: "Disciplined Implementation",
    description:
      "Hands-on execution alongside your leadership team with clear milestones, governance, and risk controls.",
  },
  {
    step: "04",
    title: "Sustained Value Realization",
    description:
      "Post-implementation performance reviews and executive capability transfer to ensure lasting impact.",
  },
];

export const CORE_VALUES = [
  {
    title: "Integrity Without Compromise",
    description:
      "We offer candid, independent counsel that prioritizes our clients' enduring interests above short-term convenience.",
  },
  {
    title: "Analytical Precision",
    description:
      "Every decision is grounded in verifiable data, financial discipline, and thorough scenario evaluation.",
  },
  {
    title: "Stewardship & Accountability",
    description:
      "We measure our reputation by the long-term resilience and performance of the organizations we advise.",
  },
  {
    title: "Quiet Excellence",
    description:
      "We believe true authority is demonstrated through meticulous craft, clarity of thought, and reliable delivery.",
  },
];

export const COMPANY_ACHIEVEMENTS = [
  {
    year: "2025",
    title: "Cross-Border Expansion Practice",
    description:
      "Advised over 40 mid-market and enterprise clients on structured multi-region commercial expansion.",
  },
  {
    year: "2023",
    title: "Institutional Governance Recognition",
    description:
      "Recognized for establishing high-trust corporate governance and risk frameworks across regulated sectors.",
  },
  {
    year: "2020",
    title: "Operational Transformation Desk",
    description:
      "Launched dedicated turnaround and margin-optimization practice delivering sustained EBITDA improvements.",
  },
  {
    year: "2016",
    title: "Foundation of the Practice",
    description:
      "Established as an independent executive advisory boutique focused on long-term client partnerships.",
  },
];

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "http://localhost:3000";
