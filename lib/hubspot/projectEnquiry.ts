import type { ProjectEnquiry } from "@/lib/validation/contactSchema";

export async function submitHubSpotProjectEnquiry(enquiry: ProjectEnquiry) {
  const portalId = process.env.HUBSPOT_PORTAL_ID?.trim();
  const formId = process.env.HUBSPOT_PROJECT_ENQUIRY_FORM_ID?.trim();

  if (!portalId || !/^\d+$/.test(portalId) ||
      !formId || !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(formId)) {
    console.error("HubSpot project enquiry form configuration is missing or invalid.");
    return false;
  }

  const details = [
    enquiry.projectType && `Project type: ${enquiry.projectType}`,
    enquiry.location && `Project location: ${enquiry.location}`,
    enquiry.timeline && `Project timeline: ${enquiry.timeline}`,
  ].filter(Boolean);

  const fields = [
    { name: "firstname", value: enquiry.name },
    { name: "email", value: enquiry.email },
    { name: "phone", value: enquiry.phone },
    { name: "message", value: [...details, enquiry.message].join("\n\n") },
  ].filter(({ value }) => Boolean(value))
    .map((field) => ({ objectTypeId: "0-1", ...field }));

  try {
    const response = await fetch(
      `https://api.hsforms.com/submissions/v3/integration/submit/${portalId}/${formId}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fields,
          context: { pageName: "Tell Us About Your Project" },
        }),
        signal: AbortSignal.timeout(8000),
      },
    );

    if (!response.ok) console.error(`HubSpot project enquiry submission failed (${response.status}).`);
    return response.ok;
  } catch {
    console.error("HubSpot project enquiry request failed.");
    return false;
  }
}
