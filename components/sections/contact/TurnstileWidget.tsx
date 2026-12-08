"use client";

import Script from "next/script";

declare global {
  interface Window {
    turnstile?: { reset: () => void };
  }
}

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

/** Turnstile tokens are single-use, so call this after every submission attempt. */
export function resetTurnstile() {
  window.turnstile?.reset();
}

/**
 * Cloudflare Turnstile challenge. The script injects a hidden
 * `cf-turnstile-response` field into the surrounding form. Renders nothing
 * when NEXT_PUBLIC_TURNSTILE_SITE_KEY is not configured.
 */
export function TurnstileWidget() {
  if (!siteKey) return null;

  return (
    <>
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />
      <div
        className="cf-turnstile mt-6"
        data-sitekey={siteKey}
        data-theme="dark"
        data-appearance="interaction-only"
      />
    </>
  );
}
