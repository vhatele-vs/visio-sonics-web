import type { ProjectEnquiry } from "@/lib/validation/contactSchema";
import {
  HUBSPOT_CONTACTS_URL,
  HUBSPOT_DEALS_URL,
  describeError,
  describeFailure,
  hubspotFetch,
  responseId,
} from "./client";

export type HubSpotRecords = { contactId?: string; dealId?: string };

function projectProperties(enquiry: ProjectEnquiry) {
  return {
    project_type: enquiry.projectType || "",
    project_location: enquiry.location || "",
    project_timeline: enquiry.timeline || "",
    project_vision: enquiry.message,
  };
}

function newContactProperties(enquiry: ProjectEnquiry) {
  return {
    firstname: enquiry.name,
    email: enquiry.email,
    ...(enquiry.phone ? { phone: enquiry.phone } : {}),
    ...projectProperties(enquiry),
  };
}

/**
 * An existing contact keeps its stored name and email: a form submission is
 * unauthenticated, so it may refresh project details but must never rewrite
 * who the contact is.
 */
function existingContactProperties(enquiry: ProjectEnquiry) {
  return {
    ...(enquiry.phone ? { phone: enquiry.phone } : {}),
    ...projectProperties(enquiry),
  };
}

/**
 * Creates a deal in the default pipeline and associates it with the contact.
 * A failure here is logged but does not fail the enquiry: the contact is the
 * part that must never be lost.
 */
async function createDeal(enquiry: ProjectEnquiry, contactId: string, headers: Record<string, string>) {
  if (process.env.HUBSPOT_CREATE_DEALS === "false") return undefined;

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
    const response = await hubspotFetch(HUBSPOT_DEALS_URL, {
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
    });

    if (!response.ok) {
      console.error(`HubSpot deal creation failed: ${await describeFailure(response)}`);
      return undefined;
    }

    return await responseId(response);
  } catch (error) {
    console.error(`HubSpot deal creation request failed: ${describeError(error)}`);
    return undefined;
  }
}

async function withDeal(
  enquiry: ProjectEnquiry,
  contactId: string | undefined,
  headers: Record<string, string>,
): Promise<HubSpotRecords> {
  const dealId = contactId ? await createDeal(enquiry, contactId, headers) : undefined;
  return { contactId, dealId };
}

/**
 * Saves a website enquiry in HubSpot (contact plus deal). Returns the record
 * ids, or false when the contact could not be saved so the caller can fall back
 * to another delivery channel.
 */
export async function submitHubSpotProjectEnquiry(enquiry: ProjectEnquiry): Promise<HubSpotRecords | false> {
  const accessToken = process.env.HUBSPOT_ACCESS_TOKEN?.trim();
  if (!accessToken) {
    console.error("HubSpot project enquiry could not be submitted: HUBSPOT_ACCESS_TOKEN is not configured.");
    return false;
  }

  const headers = {
    Authorization: `Bearer ${accessToken}`,
    "Content-Type": "application/json",
  };

  try {
    const createResponse = await hubspotFetch(HUBSPOT_CONTACTS_URL, {
      method: "POST",
      headers,
      body: JSON.stringify({ properties: newContactProperties(enquiry) }),
    });

    if (createResponse.ok) {
      return withDeal(enquiry, await responseId(createResponse), headers);
    }

    // A repeat enquiry refreshes the existing contact's project details instead
    // of failing on HubSpot's duplicate-email conflict.
    if (createResponse.status === 409) {
      const contactUrl = `${HUBSPOT_CONTACTS_URL}/${encodeURIComponent(enquiry.email)}?idProperty=email`;
      const updateResponse = await hubspotFetch(contactUrl, {
        method: "PATCH",
        headers,
        body: JSON.stringify({ properties: existingContactProperties(enquiry) }),
      });

      if (updateResponse.ok) {
        return withDeal(enquiry, await responseId(updateResponse), headers);
      }

      console.error(`HubSpot project enquiry update failed: ${await describeFailure(updateResponse)}`);
      return false;
    }

    console.error(`HubSpot project enquiry creation failed: ${await describeFailure(createResponse)}`);
    return false;
  } catch (error) {
    console.error(`HubSpot project enquiry request failed: ${describeError(error)}`);
    return false;
  }
}
