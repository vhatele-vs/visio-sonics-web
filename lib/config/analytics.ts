export const hubspotPortalId =
  process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID?.trim() || "149890294";

export const hubspotTrackingEnabled = /^\d+$/.test(hubspotPortalId);
