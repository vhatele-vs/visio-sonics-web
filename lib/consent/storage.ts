"use client";

export const CONSENT_STORAGE_KEY = "vs-cookie-consent-v1";
export type ConsentChoice = "accepted" | "rejected";

export function readConsent(): ConsentChoice | null {
  if (typeof window === "undefined") return null;
  const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
  return value === "accepted" || value === "rejected" ? value : null;
}

export function writeConsent(choice: ConsentChoice) {
  window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
}

export function clearHubSpotCookies() {
  if (typeof document === "undefined") return;

  const names = ["__hstc", "hubspotutk", "__hssc", "__hssrc"];
  const host = window.location.hostname;
  const domains = [host, `.${host}`, ".visiosonics.co.za"];

  for (const name of names) {
    document.cookie = `${name}=; Max-Age=0; path=/`;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${domain}`;
    }
  }
}
