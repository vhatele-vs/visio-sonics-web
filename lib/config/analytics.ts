export const hubspotPortalId =
  process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID?.trim() || "149890294";

// EU1 portal. Override only if the HubSpot account moves data centres.
export const hubspotTrackingHost =
  process.env.NEXT_PUBLIC_HUBSPOT_TRACKING_HOST?.trim() ||
  "js-eu1.hs-scripts.com";

export const hubspotTrackingEnabled = /^\d+$/.test(hubspotPortalId);
