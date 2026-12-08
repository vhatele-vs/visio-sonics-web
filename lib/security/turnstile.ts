const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

type VerifyResponse = { success?: boolean; "error-codes"?: string[] };

/**
 * Verifies a Cloudflare Turnstile token on the server.
 *
 * - No TURNSTILE_SECRET_KEY configured: verification is skipped with a warning
 *   so the form keeps working until the keys are set (fail open).
 * - Cloudflare unreachable: skipped with a warning, so an outage never blocks
 *   genuine leads (fail open).
 * - Cloudflare answers "not a valid token": rejected (fail closed).
 */
export async function verifyTurnstile(token: string | null, remoteIp?: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) {
    console.warn("Turnstile verification skipped: TURNSTILE_SECRET_KEY is not configured.");
    return true;
  }

  if (!token) return false;

  const body = new URLSearchParams({ secret, response: token });
  if (remoteIp && remoteIp !== "unknown") body.set("remoteip", remoteIp);

  try {
    const response = await fetch(VERIFY_URL, {
      method: "POST",
      body,
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      console.warn(`Turnstile verification skipped: Cloudflare returned HTTP ${response.status}.`);
      return true;
    }

    const result = (await response.json()) as VerifyResponse;
    if (!result.success) {
      console.warn(`Turnstile token rejected: ${(result["error-codes"] ?? []).join(", ") || "no error code"}.`);
    }
    return result.success === true;
  } catch {
    console.warn("Turnstile verification skipped: Cloudflare could not be reached.");
    return true;
  }
}
