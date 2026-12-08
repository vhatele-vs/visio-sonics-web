"use server";

import { after } from "next/server";
import { submitHubSpotProjectEnquiry } from "@/lib/hubspot/projectEnquiry";
import { sendProjectEnquiryAlert } from "@/lib/email/projectEnquiryAlert";
import { projectEnquirySchema } from "@/lib/validation/contactSchema";

type SubmissionResult = { success: true } | { success: false; error: string };

export async function submitProjectEnquiry(formData: FormData): Promise<SubmissionResult> {
  if (formData.get("website")) return { success: true };

  if (formData.get("privacyConsent") !== "on") {
    return {
      success: false,
      error: "Please confirm that you have read the privacy notice before sending your enquiry.",
    };
  }

  const parsed = projectEnquirySchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone") ?? undefined,
    projectType: formData.get("projectType") ?? undefined,
    location: formData.get("location") ?? undefined,
    timeline: formData.get("timeline") ?? undefined,
    message: formData.get("message"),
    privacyConsent: formData.get("privacyConsent"),
  });

  if (!parsed.success) {
    return { success: false, error: "Please check your details and try again." };
  }

  const records = await submitHubSpotProjectEnquiry(parsed.data);
  if (records) {
    after(() => sendProjectEnquiryAlert(records));
    return { success: true };
  }

  return {
    success: false,
    error: "We couldn’t confirm receipt of your enquiry. Please try again or use the contact details above.",
  };
}
