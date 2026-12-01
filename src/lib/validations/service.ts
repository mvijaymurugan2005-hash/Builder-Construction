import { z } from "zod";

export const serviceSchema = z.object({
  id: z.string().uuid().optional(),
  title: z
    .string()
    .trim()
    .min(2, "Service title must be at least 2 characters.")
    .max(160, "Service title is too long."),
  slug: z
    .string()
    .trim()
    .min(2, "Slug is required.")
    .max(160)
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug must contain only lowercase letters, numbers, and hyphens."
    ),
  short_description: z
    .string()
    .trim()
    .min(10, "Short description must be at least 10 characters.")
    .max(320, "Short description should be under 320 characters."),
  description: z
    .string()
    .trim()
    .min(20, "Full description must be at least 20 characters.")
    .max(5000),
  image_url: z.string().trim().max(1000).optional().nullable(),
  features: z.array(z.string().trim().min(1)).default([]),
  benefits: z.array(z.string().trim().min(1)).default([]),
  is_published: z.boolean().default(true),
  display_order: z.coerce.number().int().min(0).max(9999).default(0),
});

export type ServiceInput = z.infer<typeof serviceSchema>;
