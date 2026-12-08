import { z } from "zod";

import { projectTypes } from "@/lib/content/projectTypes";

export const contactSchema = z.object({
  name: z
    .string()
    .min(2, "Name is too short")
    .max(100, "Name is too long"),

  email: z
    .string()
    .max(254, "Email is too long") // RFC 5321 max length
    .pipe(z.email("Invalid email address")),

  phone: z
    .string()
    .max(30, "Phone number is too long")
    .regex(/^[0-9+\-\s()]*$/, "Invalid phone number")
    .optional()
    .or(z.literal("")),

  // Must match the HubSpot `project_type` dropdown; any other value would make
  // HubSpot reject the whole contact and lose the lead.
  projectType: z.enum(projectTypes, "Please choose a project type from the list").optional().or(z.literal("")),

  message: z
    .string()
    .min(10, "Message is too short")
    .max(2000, "Message is too long"),
});

export const projectEnquirySchema = contactSchema.extend({
  name: z.string().trim().pipe(contactSchema.shape.name),
  email: z.string().trim().pipe(contactSchema.shape.email),
  message: z.string().trim().pipe(contactSchema.shape.message),
  location: z.string().trim().max(150).optional(),
  timeline: z.string().trim().max(100).optional(),
  privacyConsent: z.literal("on", {
    error: "Please confirm the privacy notice before sending your enquiry.",
  }),
});

export type ProjectEnquiry = z.infer<typeof projectEnquirySchema>;
