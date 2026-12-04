import type { ProjectEnquiry } from "@/lib/validation/contactSchema";

const HUBSPOT_CONTACTS_URL = "https://api.hubapi.com/crm/v3/objects/contacts";

function contactProperties(enquiry: ProjectEnquiry) {
  return {
    firstname: enquiry.name,
    email: enquiry.email,
    ...(enquiry.phone ? { phone: enquiry.phone } : {}),
    project_type: enquiry.projectType || "",
    project_location: enquiry.location || "",
    project_timeline: enquiry.timeline || "",
    project_vision: enquiry.message,
  };
}

/**
 * Reads only HubSpot's error metadata so setup problems (missing property,
 * scope, or service key) are diagnosable without writing enquiry content to logs.
 */
async function describeFailure(response: Response): Promise<string> {
  try {
    const body = (await response.json()) as {
      category?: string;
      message?: string;
      errors?: Array<{ category?: string; message?: string }>;
    };
    const details = [
      body.category,
      body.message,
      ...(body.errors ?? []).flatMap((error) => [error.category, error.message]),
    ]
      .filter((value): value is string => Boolean(value))
      .join(" | ");

    return (details || `HTTP ${response.status}`).slice(0, 300);
  } catch {
    return `HTTP ${response.status}`;
  }
}

export async function submitHubSpotProjectEnquiry(enquiry: ProjectEnquiry) {
  const accessToken = process.env.HUBSPOT_ACCESS_TOKEN?.trim();
  if (!accessToken) {
    console.error("HubSpot project enquiry could not be submitted: HUBSPOT_ACCESS_TOKEN is not configured.");
    return false;
  }

  const headers = {
    Authorization: `Bearer ${accessToken}`,
    "Content-Type": "application/json",
  };
  const properties = contactProperties(enquiry);
  const signal = AbortSignal.timeout(8000);

  try {
    const createResponse = await fetch(HUBSPOT_CONTACTS_URL, {
      method: "POST",
      headers,
      body: JSON.stringify({ properties }),
      signal,
    });

    if (createResponse.ok) return true;

    // A repeat enquiry should refresh the existing contact's project details
    // instead of failing on HubSpot's duplicate-email conflict.
    if (createResponse.status === 409) {
      const contactUrl = `${HUBSPOT_CONTACTS_URL}/${encodeURIComponent(enquiry.email)}?idProperty=email`;
      const updateResponse = await fetch(contactUrl, {
        method: "PATCH",
        headers,
        body: JSON.stringify({ properties }),
        signal,
      });

      if (updateResponse.ok) return true;

      console.error(`HubSpot project enquiry update failed: ${await describeFailure(updateResponse)}`);
      return false;
    }

    console.error(`HubSpot project enquiry creation failed: ${await describeFailure(createResponse)}`);
    return false;
  } catch {
    console.error("HubSpot project enquiry request failed.");
    return false;
  }
}
