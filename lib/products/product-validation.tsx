import { z } from "zod";

export const productSchema = z.object({
  name: z
    .string()
    .min(3, "Name must be at least 3 characters long")
    .max(100, "Name must be at most 100 characters long"),
  slug: z
    .string()
    .min(3, "Slug must be at least 3 characters long")
    .max(100, "Slug must be at most 100 characters long")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be URL-friendly"),
  tagline: z
    .string()
    .min(3, "Tagline must be at least 3 characters long")
    .max(100, "Tagline must be at most 100 characters long"),
  description: z
    .string()
    .min(3, "Description must be at least 3 characters long"),
  websiteUrl: z.string().url("Invalid URL"),
  tags: z
    .string()
    .min(3, "Tags must be at least 3 characters long")
    .transform((value: string) =>
      value.split(",").map((tag: string) => tag.trim().toLowerCase())
    ),
});
