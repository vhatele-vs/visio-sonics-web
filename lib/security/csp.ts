/**
 * Content-Security-Policy for the public site.
 *
 * A nonce-based policy would force every page to render dynamically and lose
 * the static/ISR pages, so this is a static policy. Inline scripts stay allowed
 * because Next.js hydration data and the JSON-LD block are inline; everything
 * else (frames, objects, base URI, form targets, connections, other origins)
 * is locked down. Add a host here before loading any new third-party script.
 */
const TURNSTILE = "https://challenges.cloudflare.com";

const HUBSPOT_SCRIPTS = [
  "https://js.hs-scripts.com",
  "https://*.hs-scripts.com",
  "https://js.hs-analytics.net",
  "https://*.hs-analytics.net",
  "https://js.hs-banner.com",
  "https://*.hs-banner.com",
  "https://js.hsadspixel.com",
  "https://*.hsadspixel.com",
  "https://js.hsleadflows.net",
  "https://*.hsleadflows.net",
  "https://js.hscollectedforms.net",
  "https://*.hscollectedforms.net",
];

const HUBSPOT_CONNECT = [
  "https://api.hubapi.com",
  "https://api.hsforms.com",
  "https://forms.hsforms.com",
  "https://*.hubspot.com",
  "https://*.hs-analytics.net",
  "https://*.hs-scripts.com",
  "https://*.hs-banner.com",
  "https://*.hscollectedforms.net",
];

const HUBSPOT_IMAGES = [
  "https://*.hubspot.com",
  "https://*.hs-scripts.com",
  "https://*.hs-analytics.net",
  "https://*.hsadspixel.com",
];

function sentryConnectOrigins(): string[] {
  const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;
  if (!dsn) return [];

  try {
    const url = new URL(dsn);
    return url.protocol === "https:" ? [url.origin] : [];
  } catch {
    return [];
  }
}

export function buildContentSecurityPolicy(): string {
  const directives: Record<string, string[]> = {
    "default-src": ["'self'"],
    "script-src": ["'self'", "'unsafe-inline'", TURNSTILE, ...HUBSPOT_SCRIPTS],
    "style-src": ["'self'", "'unsafe-inline'"],
    "img-src": ["'self'", "data:", "blob:", ...HUBSPOT_IMAGES],
    "media-src": ["'self'"],
    "font-src": ["'self'"],
    "connect-src": ["'self'", TURNSTILE, ...HUBSPOT_CONNECT, ...sentryConnectOrigins()],
    "frame-src": [TURNSTILE],
    "object-src": ["'none'"],
    "base-uri": ["'self'"],
    "form-action": ["'self'"],
    "frame-ancestors": ["'none'"],
  };

  return Object.entries(directives)
    .map(([name, sources]) => `${name} ${sources.join(" ")}`)
    .join("; ");
}
