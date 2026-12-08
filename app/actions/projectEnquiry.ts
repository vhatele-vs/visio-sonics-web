"use server";

import { headers } from "next/headers";
import { after } from "next/server";
import { shouldSkipCrmWrites } from "@/lib/config/environment";
import { sendEnquiryFallback } from "@/lib/email/enquiryFallback";
import { sendProjectEnquiryAlert } from "@/lib/email/projectEnquiryAlert";
import { submitHubSpotProjectEnquiry } from "@/lib/hubspot/projectEnquiry";
import { isRateLimited, rememberSubmission, wasRecentlySubmitted } from "@/lib/security/requestGuard";
import { verifyTurnstile } from "@/lib/security/turnstile";
import { projectEnquirySchema } from "@/lib/validation/contactSchema";

type SubmissionResult = { success: true } | { success: false; error: string };

const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const DUPLICATE_WINDOW_MS = 2 * 60 * 1000;

const RECEIPT_ERROR =
  "We couldn’t confirm receipt of your enquiry. Please try again or use the contact details above.";

const fieldLabels: Record<string, string> = {
  name: "your name",
  email: "a valid email address",
  phone: "a valid phone number",
  projectType: "a project type from the list",
  location: "a shorter project location",
  timeline: "a shorter project timeline",
  message: "a project description of 10 to 2000 characters",
};

function fieldErrorMessage(issues: ReadonlyArray<{ path: ReadonlyArray<PropertyKey> }>): string {
  const fields = Array.from(
    new Set(
      issues
        .map((issue) => fieldLabels[String(issue.path[0])])
        .filter((label): label is string => Boolean(label)),
    ),
  );

  return fields.length
    ? `Please check ${fields.join(", ")} and try again.`
    : "Please check your details and try again.";
}

export async function submitProjectEnquiry(formData: FormData): Promise<SubmissionResult> {
  if (formData.get("website")) return { success: true };

  if (formData.get("privacyConsent") !== "on") {
    return {
      success: false,
      error: "Please confirm that you have read the privacy notice before sending your enquiry.",
    };
  }

  const requestHeaders = await headers();
  const ip =
    requestHeaders.get("cf-connecting-ip") ??
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";

  if (isRateLimited(`enquiry:${ip}`, RATE_LIMIT, RATE_WINDOW_MS)) {
    return { success: false, error: "Too many enquiries from this connection. Please try again later." };
  }

  const challengeToken = formData.get("cf-turnstile-response");
  const humanVerified = await verifyTurnstile(typeof challengeToken === "string" ? challengeToken : null, ip);
  if (!humanVerified) {
    return { success: false, error: "We couldn’t verify that you are human. Please try again." };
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
    return { success: false, error: fieldErrorMessage(parsed.error.issues) };
  }

  const enquiry = parsed.data;

  if (shouldSkipCrmWrites()) {
    console.warn(
      "Preview deployment: enquiry validated but not sent to HubSpot or Resend. Set HUBSPOT_ENABLE_IN_PREVIEW=true to enable.",
    );
    return { success: true };
  }

  const fingerprint = `${enquiry.email.toLowerCase()}|${enquiry.message}`;

  // A double-click or retry of the same enquiry must not create a second deal.
  if (wasRecentlySubmitted(fingerprint, DUPLICATE_WINDOW_MS)) return { success: true };

  const records = await submitHubSpotProjectEnquiry(enquiry);
  if (records) {
    rememberSubmission(fingerprint);
    after(() => sendProjectEnquiryAlert(records));
    return { success: true };
  }

  // HubSpot could not save the lead: deliver the full enquiry to the studio inbox instead.
  if (await sendEnquiryFallback(enquiry)) {
    rememberSubmission(fingerprint);
    return { success: true };
  }

  return { success: false, error: RECEIPT_ERROR };
}
