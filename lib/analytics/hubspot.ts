"use client";

import { readConsent } from "@/lib/consent/storage";

type HubSpotWindow = Window & {
  _hsq?: unknown[][];
};

/**
 * Links the current HubSpot visitor cookie to the contact record after a
 * successful enquiry. No-op unless analytics consent was granted.
 */
export function identifyHubSpotVisitor(email: string) {
  if (!email || readConsent() !== "accepted") return;

  const hubspot = window as HubSpotWindow;
  hubspot._hsq = hubspot._hsq ?? [];
  hubspot._hsq.push(["identify", { email }]);
}
