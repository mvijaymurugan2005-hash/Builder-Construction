import { z } from "zod";

const phoneRegex = /^[+]?[\d\s\-()]{7,20}$/;

export const enquirySchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Full name is too long."),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, "Please enter a valid mobile or telephone number."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid corporate or personal email address.")
    .max(160, "Email address is too long."),
  service_id: z.string().trim().optional().nullable(),
  service_name: z.string().trim().max(160).optional().nullable(),
  subject: z
    .string()
    .trim()
    .min(2, "Please provide a brief subject.")
    .max(200, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(10, "Please provide at least 10 characters describing your enquiry.")
    .max(4000, "Message must be under 4,000 characters."),
  // Honeypot anti-spam field — must remain empty
  website: z.string().max(0, "Spam detected.").optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const enquiryUpdateSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(["new", "in_progress", "completed", "archived"]),
  admin_notes: z.string().max(4000).default(""),
});
