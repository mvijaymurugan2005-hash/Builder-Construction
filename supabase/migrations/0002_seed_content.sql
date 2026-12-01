-- ============================================================================
-- Migration 0002: Seed Configurable Placeholder Content
-- Note: All brand names, contact info, and copy are placeholders designed to
-- be updated directly via the Admin Dashboard -> Website Content & Services.
-- ============================================================================

insert into public.site_settings (setting_key, setting_value)
values
  ('brand', '{
    "companyName": "Aurelia Advisory Group",
    "shortName": "AURELIA",
    "tagline": "Strategic Corporate Excellence & Institutional Advisory",
    "metaDescription": "Aurelia Advisory Group delivers bespoke corporate strategy, operational transformation, and executive advisory services for ambitious enterprises."
  }'::jsonb),
  ('hero', '{
    "eyebrow": "CORPORATE ADVISORY & INSTITUTIONAL SOLUTIONS",
    "headline": "Enduring Strategy for Market-Defining Enterprises",
    "description": "We partner with founders, boards, and institutional leaders to architect resilient growth strategies, streamline complex operations, and unlock long-term enterprise value.",
    "primaryCtaLabel": "Contact Us",
    "secondaryCtaLabel": "Explore Services",
    "imageUrl": "/images/hero-corporate.jpg"
  }'::jsonb),
  ('about', '{
    "overview": "Founded on the principles of analytical rigor, discretion, and measurable execution, Aurelia Advisory Group serves established enterprises and high-growth organizations across key commercial sectors. Our multidisciplinary partners combine global institutional experience with deep regional insight.",
    "vision": "To be the most trusted strategic partner for forward-looking enterprises, setting the benchmark for governance, clarity, and sustainable commercial impact.",
    "mission": "To deliver bespoke corporate solutions grounded in precision, integrity, and disciplined execution—enabling our clients to navigate complexity with confidence.",
    "managementTitle": "Executive Leadership",
    "managementIntro": "Our firm is led by senior principals with decades of combined leadership across corporate finance, institutional governance, and operational transformation. Every engagement receives direct partner-level oversight from initial mandate through final delivery.",
    "imageUrl": "/images/about-boardroom.jpg"
  }'::jsonb),
  ('contact', '{
    "email": "contact@yourcompany.com",
    "phone": "+91 00000 00000",
    "whatsappNumber": "91XXXXXXXXXX",
    "whatsappMessage": "Hello, I would like to schedule a corporate consultation.",
    "address": "Suite 400, Executive Tower, Financial District, Business City 000000",
    "workingHours": "Monday – Friday: 9:00 AM – 6:30 PM | Saturday: By Appointment",
    "mapEmbedUrl": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509374!2d144.9537353153167!3d-37.816279742021665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDQ4JzU4LjYiUyAxNDTCsDU3JzEzLjQiRQ!5e0!3m2!1sen!2s!4v1610000000000!5m2!1sen!2s"
  }'::jsonb),
  ('social', '{
    "linkedin": "https://linkedin.com/company/your-company",
    "twitter": "https://x.com/your-company",
    "instagram": "https://instagram.com/your-company",
    "facebook": ""
  }'::jsonb),
  ('stats', '[
    { "value": "15+", "label": "Years of Corporate Excellence" },
    { "value": "240+", "label": "Enterprise Mandates Delivered" },
    { "value": "98%", "label": "Client Retention Rate" },
    { "value": "12", "label": "Industry Verticals Served" }
  ]'::jsonb)
on conflict (setting_key) do nothing;

insert into public.services (title, slug, short_description, description, image_url, features, benefits, is_published, display_order)
values
  (
    'Corporate Strategy & Advisory',
    'corporate-strategy-advisory',
    'Board-level strategic planning, market expansion roadmaps, and competitive positioning for sustainable growth.',
    'We work alongside executive teams and boards to define clear, actionable multi-year strategies. From market entry analysis and portfolio optimization to commercial turnaround planning, our advisory practice translates ambiguity into decisive competitive advantage.',
    '/images/service-advisory.jpg',
    '["Comprehensive market & competitive intelligence", "Multi-year strategic growth roadmaps", "Board presentation & stakeholder alignment", "KPI architecture & quarterly governance reviews"]'::jsonb,
    '["Accelerated entry into high-margin markets", "Disciplined capital and resource allocation", "Clear executive alignment across business units"]'::jsonb,
    true,
    1
  ),
  (
    'Operational Excellence & Transformation',
    'operational-excellence-transformation',
    'End-to-end organizational design, process optimization, and performance systems that elevate enterprise efficiency.',
    'Modern enterprises require agile, resilient operating models. We diagnose structural bottlenecks across supply chain, finance, and commercial delivery, implementing measurable process frameworks that protect margins and scale effortlessly.',
    '/images/service-operations.jpg',
    '["Operating model & workflow diagnostics", "Cost structure & margin optimization", "Digital systems integration roadmap", "Change management & executive coaching"]'::jsonb,
    '["Measurable reduction in operational friction", "Improved cross-functional accountability", "Scalable infrastructure ready for expansion"]'::jsonb,
    true,
    2
  ),
  (
    'Capital Structuring & Transaction Support',
    'capital-structuring-transaction-support',
    'Commercial due diligence, valuation readiness, and strategic transaction advisory for pivotal corporate milestones.',
    'Whether preparing for institutional investment, strategic partnerships, or mergers and acquisitions, our transaction team ensures your financial narrative, governance documentation, and commercial positioning meet the highest institutional standards.',
    '/images/service-capital.jpg',
    '["Investment readiness & financial modeling", "Commercial & operational due diligence", "Partner & counterparty evaluation", "Post-transaction integration planning"]'::jsonb,
    '["Stronger valuation positioning with stakeholders", "Reduced execution risk during complex deals", "Seamless post-merger operational continuity"]'::jsonb,
    true,
    3
  ),
  (
    'Governance, Risk & Compliance',
    'governance-risk-compliance',
    'Institutional risk frameworks, regulatory readiness, and corporate governance structures built for long-term resilience.',
    'Sustained enterprise value depends on sound governance. We assist leadership teams in establishing transparent reporting protocols, enterprise risk registers, and internal audit readiness that inspire confidence among regulators, lenders, and clients.',
    '/images/about-boardroom.jpg',
    '["Enterprise risk assessment & mitigation", "Board charter & committee structuring", "Regulatory compliance gap analysis", "Internal controls & reporting frameworks"]'::jsonb,
    '["Enhanced institutional trust and credibility", "Proactive protection against regulatory exposure", "Decision-ready visibility for senior leadership"]'::jsonb,
    true,
    4
  )
on conflict (slug) do nothing;

insert into public.testimonials (client_name, client_role, company_name, quote, rating, is_published, display_order)
select * from (values
  (
    'Vikram Mehta',
    'Managing Director',
    'Meridian Industrial Holdings',
    'Their strategic clarity and disciplined execution transformed how our board approaches regional expansion. Every recommendation was backed by rigorous commercial analysis.',
    5,
    true,
    1
  ),
  (
    'Elena Rostova',
    'Chief Operating Officer',
    'Northstar Logistics Group',
    'A rare advisory partner that stays accountable beyond the presentation deck. Their operational framework delivered measurable margin improvement within two quarters.',
    5,
    true,
    2
  ),
  (
    'Tariq Al-Mansoor',
    'Chairman',
    'Crestline Capital Ventures',
    'Discreet, thorough, and genuinely invested in long-term outcomes. Their transaction readiness work positioned our group with remarkable institutional credibility.',
    5,
    true,
    3
  )
) as v(client_name, client_role, company_name, quote, rating, is_published, display_order)
where not exists (select 1 from public.testimonials limit 1);
