import { z } from "zod";

export const indianPhoneRegex = /^[6-9]\d{9}$/;

export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(100),
  phone: z
    .string()
    .transform(normalizeIndianPhone)
    .refine((val) => indianPhoneRegex.test(val), {
      message: "Enter a valid 10-digit Indian mobile number",
    }),
  interest: z.enum([
    "gold",
    "diamond",
    "bridal",
    "coins",
    "silver",
    "general",
  ]),
  preferredVisitDate: z.string().trim().optional().default(""),
  notes: z.string().trim().max(500).optional().default(""),
  locale: z.enum(["mr", "en"]).default("mr"),
  website: z.string().max(0).optional().default(""), // Honeypot
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const careerApplicationSchema = z.object({
  roleSlug: z.string().trim().min(1, "Please select a role"),
  candidateName: z
    .string()
    .trim()
    .min(2, "Please enter your full name")
    .max(100),
  phone: z
    .string()
    .transform(normalizeIndianPhone)
    .refine((val) => indianPhoneRegex.test(val), {
      message: "Enter a valid 10-digit Indian mobile number",
    }),
  experienceYears: z.string().trim().min(1, "Enter experience details").max(40),
  notes: z.string().trim().max(500).optional().default(""),
  locale: z.enum(["mr", "en"]).default("mr"),
  website: z.string().max(0).optional().default(""), // Honeypot
});

export type CareerApplicationInput = z.infer<typeof careerApplicationSchema>;

export const adminRateUpdateSchema = z.object({
  isVisible: z.boolean(),
  rate24kPer10g: z.number().int().positive().max(1000000),
  rate22kPer10g: z.number().int().positive().max(1000000),
  rate18kPer10g: z.number().int().positive().max(1000000).optional(),
  silverRatePerKg: z.number().int().positive().max(1000000).optional(),
});

export const adminProductToggleSchema = z.object({
  productId: z.string().min(1),
  isPublished: z.boolean(),
});

export const adminNewProductSchema = z.object({
  sku: z.string().trim().min(3).max(32),
  nameEn: z.string().trim().min(2).max(120),
  nameMr: z.string().trim().min(2).max(120),
  collectionSlug: z.enum(["gold", "diamond", "bridal", "coins", "silver"]),
  purity: z.string().trim().min(2).max(60),
  weightRange: z.string().trim().min(2).max(40),
  weightBucket: z.enum(["under-5g", "5-15g", "15-30g", "30g-plus"]),
  subTypeEn: z.string().trim().min(2).max(60),
  subTypeMr: z.string().trim().min(2).max(60),
});
