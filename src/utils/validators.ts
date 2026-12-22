import { z } from "zod";

export const leadSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name").max(120),
  email: z.string().email("Enter a valid email address"),
  phone: z
    .string()
    .optional()
    .refine((v) => !v || /^[+\d][\d\s().-]{6,20}$/.test(v), "Enter a valid phone number"),
  company: z.string().max(120).optional(),
  service: z.string().min(2, "Select a service"),
  description: z.string().min(10, "Tell us a little more about your project").max(4000),
  budget: z.string().optional(),
  timeline: z.string().optional(),
  consent: z.literal(true, { errorMap: () => ({ message: "Please consent to be contacted" }) }),
});

export type LeadForm = z.infer<typeof leadSchema>;

export function sanitizeForSheet(value: string | undefined | null): string {
  if (!value) return "";
  // Prevent spreadsheet formula injection
  const str = String(value).trim().slice(0, 4000);
  return /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
}