import { createHmac, timingSafeEqual } from "node:crypto";

export const SANITY_SIGNATURE_HEADER = "sanity-webhook-signature";

/**
 * Verifies a Sanity webhook signature.
 *
 * Sanity sends `t=<timestamp>,v1=<signature>` where the signature is the
 * base64url HMAC-SHA256 of `<timestamp>.<raw request body>`. The body must be
 * the raw, unparsed text, because re-serialising JSON changes the bytes.
 */
export function isValidSanitySignature(rawBody: string, header: string | null, secret: string): boolean {
  if (!header || !secret) return false;

  const parts = new Map<string, string>();
  for (const part of header.split(",")) {
    const separator = part.indexOf("=");
    if (separator > 0) parts.set(part.slice(0, separator).trim(), part.slice(separator + 1).trim());
  }

  const timestamp = parts.get("t");
  const signature = parts.get("v1");
  if (!timestamp || !signature) return false;

  const expected = createHmac("sha256", secret).update(`${timestamp}.${rawBody}`).digest("base64url");

  const received = Buffer.from(signature);
  const computed = Buffer.from(expected);
  return received.length === computed.length && timingSafeEqual(received, computed);
}
