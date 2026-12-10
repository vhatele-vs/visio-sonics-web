"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import { useConsent } from "@/components/consent/ConsentProvider";
import {
  hubspotPortalId,
  hubspotTrackingEnabled,
  hubspotTrackingHost,
} from "@/lib/config/analytics";

type HubSpotWindow = Window & {
  _hsq?: unknown[][];
};

export default function HubSpotTracking() {
  const { consent } = useConsent();
  const pathname = usePathname();
  const lastTrackedPath = useRef<string | null>(null);

  useEffect(() => {
    if (consent !== "accepted" || !hubspotTrackingEnabled) return;
    if (lastTrackedPath.current === pathname) return;

    lastTrackedPath.current = pathname;

    const hubspot = window as HubSpotWindow;
    hubspot._hsq = hubspot._hsq ?? [];
    hubspot._hsq.push(["setPath", pathname]);
    hubspot._hsq.push(["trackPageView"]);
  }, [consent, pathname]);

  if (consent !== "accepted" || !hubspotTrackingEnabled) return null;

  return (
    <Script
      id="hs-scripts"
      src={`https://${hubspotTrackingHost}/${hubspotPortalId}.js`}
      strategy="afterInteractive"
    />
  );
}
