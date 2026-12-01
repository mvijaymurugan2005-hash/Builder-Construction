export type EnquiryStatus = "new" | "in_progress" | "completed" | "archived";

export type UserRole = "admin" | "staff";

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  role: UserRole;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Service {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  description: string;
  image_url: string | null;
  features: string[];
  benefits: string[];
  is_published: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface Enquiry {
  id: string;
  full_name: string;
  phone: string;
  email: string;
  service_id: string | null;
  service_name: string | null;
  subject: string;
  message: string;
  status: EnquiryStatus;
  admin_notes: string;
  created_at: string;
  updated_at: string;
}

export interface Testimonial {
  id: string;
  client_name: string;
  client_role: string;
  company_name: string;
  quote: string;
  rating: number;
  is_published: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface BrandSettings {
  companyName: string;
  shortName: string;
  tagline: string;
  metaDescription: string;
}

export interface HeroSettings {
  eyebrow: string;
  headline: string;
  description: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  imageUrl: string;
}

export interface AboutSettings {
  overview: string;
  vision: string;
  mission: string;
  managementTitle: string;
  managementIntro: string;
  imageUrl: string;
}

export interface ContactSettings {
  email: string;
  phone: string;
  whatsappNumber: string;
  whatsappMessage: string;
  address: string;
  workingHours: string;
  mapEmbedUrl: string;
}

export interface SocialSettings {
  linkedin: string;
  twitter: string;
  instagram: string;
  facebook: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface SiteContent {
  brand: BrandSettings;
  hero: HeroSettings;
  about: AboutSettings;
  contact: ContactSettings;
  social: SocialSettings;
  stats: StatItem[];
}

export interface DashboardMetrics {
  totalEnquiries: number;
  newEnquiries: number;
  pendingEnquiries: number;
  completedEnquiries: number;
  totalServices: number;
  publishedServices: number;
}
