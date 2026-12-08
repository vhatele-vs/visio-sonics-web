const HUBSPOT_RECORDS_URL = "https://app-eu1.hubspot.com/contacts/149890294/record";
const ZOHO_INBOX = "hello@visiosonics.co.za";

export async function sendProjectEnquiryAlert(records: { contactId?: string; dealId?: string }) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.RESEND_ENQUIRY_FROM?.trim();
  if (!apiKey || !from) {
    console.warn("Project enquiry alert skipped: RESEND_API_KEY or RESEND_ENQUIRY_FROM is missing.");
    return;
  }

  const lines = ["A new website project enquiry was saved in HubSpot."];
  if (records.dealId) lines.push(`Deal: ${HUBSPOT_RECORDS_URL}/0-3/${records.dealId}`);
  if (records.contactId) lines.push(`Contact: ${HUBSPOT_RECORDS_URL}/0-1/${records.contactId}`);
  if (!records.dealId) lines.push("Open HubSpot to review the enquiry and confirm its deal status.");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        ...(records.dealId ? { "Idempotency-Key": `project-enquiry/${records.dealId}` } : {}),
      },
      body: JSON.stringify({
        from,
        to: [ZOHO_INBOX],
        subject: "Visio Sonics | New project enquiry",
        text: lines.join("\n\n"),
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) console.error(`Project enquiry alert failed: Resend HTTP ${response.status}.`);
  } catch {
    console.error("Project enquiry alert request failed.");
  }
}
