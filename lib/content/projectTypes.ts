/**
 * The six project types accepted by the enquiry form. These must match the
 * options of the HubSpot `project_type` dropdown created by
 * scripts/hubspot/setup-properties.mjs: HubSpot rejects any other value.
 */
export const projectTypes = [
  "Luxury Residence",
  "Commercial",
  "Boardroom",
  "Hospitality",
  "Private Cinema",
  "Other",
] as const;

export type ProjectType = (typeof projectTypes)[number];
