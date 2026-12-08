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

export function buildContentSecurityPolicy(): string {
  const directives: Record<string, string[]> = {
    "default-src": ["'self'"],
    "script-src": ["'self'", "'unsafe-inline'", TURNSTILE],
    "style-src": ["'self'", "'unsafe-inline'"],
    "img-src": ["'self'", "data:", "blob:"],
    "media-src": ["'self'"],
    "font-src": ["'self'"],
    "connect-src": ["'self'", TURNSTILE],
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
