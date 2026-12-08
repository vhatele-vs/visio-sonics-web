import { siteConfig } from "@/lib/config/site";
import type { ProjectEnquiry } from "@/lib/validation/contactSchema";

/**
 * Last-resort delivery: when HubSpot cannot save an enquiry, email the full
 * enquiry to the studio inbox so the lead is never lost. Returns true only when
 * Resend accepted the message.
 */
export async function sendEnquiryFallback(enquiry: ProjectEnquiry): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.RESEND_ENQUIRY_FROM?.trim();
  if (!apiKey || !from) {
    console.error("Enquiry fallback unavailable: RESEND_API_KEY or RESEND_ENQUIRY_FROM is missing.");
    return false;
  }

  const lines = [
    "HubSpot could not save this website enquiry. Please add it to HubSpot manually and reply to the sender.",
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone || "-"}`,
    `Project type: ${enquiry.projectType || "-"}`,
    `Location: ${enquiry.location || "-"}`,
    `Timeline: ${enquiry.timeline || "-"}`,
    `Vision:\n${enquiry.message}`,
  ];

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [siteConfig.email],
        reply_to: enquiry.email,
        subject: "Visio Sonics | Website enquiry (not saved in HubSpot)",
        text: lines.join("\n\n"),
      }),
      signal: AbortSignal.timeout(6000),
    });

    if (!response.ok) {
      console.error(`Enquiry fallback failed: Resend HTTP ${response.status}.`);
      return false;
    }
    return true;
  } catch {
    console.error("Enquiry fallback request failed.");
    return false;
  }
}
