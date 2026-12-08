import type { ProjectEnquiry } from "@/lib/validation/contactSchema";

const HUBSPOT_CONTACTS_URL = "https://api.hubapi.com/crm/v3/objects/contacts";
const HUBSPOT_DEALS_URL = "https://api.hubapi.com/crm/v3/objects/deals";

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

async function responseId(response: Response): Promise<string | undefined> {
  try {
    const body = (await response.json()) as { id?: string };
    return typeof body.id === "string" ? body.id : undefined;
  } catch {
    return undefined;
  }
}

/**
 * Creates a deal in the default pipeline and associates it with the contact.
 * A failure here is logged but does not fail the enquiry: the contact is the
 * part that must never be lost.
 */
async function createDeal(
  enquiry: ProjectEnquiry,
  contactId: string,
  headers: Record<string, string>,
  signal: AbortSignal,
) {
  if (process.env.HUBSPOT_CREATE_DEALS === "false") return;

  const properties: Record<string, string> = {
    dealname: `${enquiry.name} — ${enquiry.projectType || "Project Enquiry"}`.slice(0, 255),
    description: enquiry.message,
    pipeline: process.env.HUBSPOT_DEAL_PIPELINE_ID?.trim() || "default",
    dealstage: process.env.HUBSPOT_DEAL_STAGE_ID?.trim() || "appointmentscheduled",
    project_vision: enquiry.message,
  };

  if (enquiry.projectType) properties.project_type = enquiry.projectType;
  if (enquiry.location) properties.project_location = enquiry.location;
  if (enquiry.timeline) properties.project_timeline = enquiry.timeline;

  try {
    const response = await fetch(HUBSPOT_DEALS_URL, {
      method: "POST",
      headers,
      body: JSON.stringify({
        properties,
        associations: [
          {
            to: { id: contactId },
            types: [{ associationCategory: "HUBSPOT_DEFINED", associationTypeId: 3 }],
          },
        ],
      }),
      signal,
    });

    if (!response.ok) {
      console.error(`HubSpot deal creation failed: ${await describeFailure(response)}`);
      return;
    }

    return await responseId(response);
  } catch {
    console.error("HubSpot deal creation request failed.");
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

    if (createResponse.ok) {
      const contactId = await responseId(createResponse);
      const dealId = contactId ? await createDeal(enquiry, contactId, headers, signal) : undefined;
      return { contactId, dealId };
    }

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

      if (updateResponse.ok) {
        const contactId = await responseId(updateResponse);
        const dealId = contactId ? await createDeal(enquiry, contactId, headers, signal) : undefined;
        return { contactId, dealId };
      }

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
