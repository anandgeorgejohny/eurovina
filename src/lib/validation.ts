import { z } from "zod";

export const ENQUIRY_SERVICES = [
  "Unskilled Work Permits (Employer Tie-Ups)",
  "Skilled Worker & EU Blue Card Programs",
  "Employment Visa & Post-Permit Assistance",
  "Schengen Visit & Tourist Visas",
  "Student Visas & University Admissions",
  "Other Visa Consultation",
] as const;

export const ENQUIRY_DESTINATIONS = [
  "Malta",
  "Portugal",
  "Poland",
  "Hungary",
  "Serbia",
  "Croatia",
  "Romania",
  "Bulgaria",
  "Slovakia",
  "Lithuania",
  "Germany",
  "Netherlands",
  "Denmark",
  "Austria",
  "France",
  "Spain",
  "Estonia",
  "Czech Republic",
  "Belgium",
  "Finland",
  "Sweden",
  "Schengen Short-Stay",
  "European University Admissions",
  "Advise me on options",
] as const;

export const consultationSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120, "Name is too long."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email is too long."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone or WhatsApp number.")
    .max(32, "Phone number is too long.")
    .regex(/^[+()0-9\s-]+$/, "Use digits, spaces, +, (), or hyphens only."),
  service: z.enum(ENQUIRY_SERVICES, {
    errorMap: () => ({ message: "Please select a service pathway." }),
  }),
  destination: z.enum(ENQUIRY_DESTINATIONS, {
    errorMap: () => ({ message: "Please select a preferred destination." }),
  }),
  currentResidence: z
    .string()
    .trim()
    .max(100, "Entry is too long.")
    .optional()
    .default("United Arab Emirates"),
  message: z
    .string()
    .trim()
    .min(
      10,
      "Share a short note about your background or timeline (at least 10 characters)."
    )
    .max(2000, "Message must be under 2,000 characters."),
  consent: z.literal(true, {
    errorMap: () => ({
      message: "Please confirm you have read the Privacy Policy before submitting.",
    }),
  }),
  // Honeypot anti-spam field — real users leave this blank; bots that populate it
  // are accepted at validation and silently discarded in the route handler.
  companyWebsite: z.string().max(500).optional().default(""),
});

export type ConsultationPayload = z.infer<typeof consultationSchema>;
