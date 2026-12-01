import { z } from "zod";

export const brandSettingsSchema = z.object({
  companyName: z.string().trim().min(2).max(120),
  shortName: z.string().trim().min(2).max(40),
  tagline: z.string().trim().min(4).max(200),
  metaDescription: z.string().trim().min(10).max(320),
});

export const heroSettingsSchema = z.object({
  eyebrow: z.string().trim().min(2).max(120),
  headline: z.string().trim().min(5).max(200),
  description: z.string().trim().min(10).max(600),
  primaryCtaLabel: z.string().trim().min(2).max(50),
  secondaryCtaLabel: z.string().trim().min(2).max(50),
  imageUrl: z.string().trim().max(1000),
});

export const aboutSettingsSchema = z.object({
  overview: z.string().trim().min(20).max(2500),
  vision: z.string().trim().min(10).max(1000),
  mission: z.string().trim().min(10).max(1000),
  managementTitle: z.string().trim().min(2).max(120),
  managementIntro: z.string().trim().min(20).max(2000),
  imageUrl: z.string().trim().max(1000),
});

export const contactSettingsSchema = z.object({
  email: z.string().trim().email(),
  phone: z.string().trim().min(5).max(40),
  whatsappNumber: z.string().trim().min(5).max(30),
  whatsappMessage: z.string().trim().min(5).max(300),
  address: z.string().trim().min(5).max(400),
  workingHours: z.string().trim().min(5).max(200),
  mapEmbedUrl: z.string().trim().max(1500),
});

export const socialSettingsSchema = z.object({
  linkedin: z.string().trim().max(300),
  twitter: z.string().trim().max(300),
  instagram: z.string().trim().max(300),
  facebook: z.string().trim().max(300),
});

export const testimonialSchema = z.object({
  id: z.string().uuid().optional(),
  client_name: z.string().trim().min(2).max(120),
  client_role: z.string().trim().max(120).default(""),
  company_name: z.string().trim().max(120).default(""),
  quote: z.string().trim().min(10).max(1200),
  rating: z.coerce.number().int().min(1).max(5).default(5),
  is_published: z.boolean().default(true),
  display_order: z.coerce.number().int().min(0).max(9999).default(0),
});
