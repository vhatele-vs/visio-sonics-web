const RETRYABLE_STATUS = new Set([429, 500, 502, 503, 504]);
const MAX_ATTEMPTS = 3;
const ATTEMPT_TIMEOUT_MS = 6000;
const MAX_RETRY_DELAY_MS = 2000;

export const HUBSPOT_CONTACTS_URL = "https://api.hubapi.com/crm/v3/objects/contacts";
export const HUBSPOT_DEALS_URL = "https://api.hubapi.com/crm/v3/objects/deals";

function sleep(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

function retryDelay(response: Response, attempt: number): number {
  const retryAfter = Number(response.headers.get("retry-after"));
  const requested = Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter * 1000 : 400 * 2 ** attempt;
  return Math.min(requested, MAX_RETRY_DELAY_MS);
}

/**
 * Calls HubSpot with a fresh timeout per attempt. Retries rate limits (429) and
 * transient server errors (5xx) as well as network failures, then returns the
 * last response. Throws only when every attempt failed at network level.
 */
export async function hubspotFetch(url: string, init: RequestInit): Promise<Response> {
  let lastError: unknown;

  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt += 1) {
    const isLast = attempt === MAX_ATTEMPTS - 1;

    try {
      const response = await fetch(url, { ...init, signal: AbortSignal.timeout(ATTEMPT_TIMEOUT_MS) });
      if (!RETRYABLE_STATUS.has(response.status) || isLast) return response;
      await sleep(retryDelay(response, attempt));
    } catch (error) {
      lastError = error;
      if (isLast) throw error;
      await sleep(400 * 2 ** attempt);
    }
  }

  throw lastError;
}

/**
 * Reads only HubSpot's error metadata so setup problems (missing property,
 * scope, or service key) are diagnosable without writing enquiry content to logs.
 */
export async function describeFailure(response: Response): Promise<string> {
  try {
    const body = (await response.json()) as {
      category?: string;
      message?: string;
      errors?: Array<{ category?: string; message?: string }>;
    };
    const details = [
      body.category,
      body.message,
      ...(body.errors ?? []).flatMap((error) => [error.category, error.message]),
    ]
      .filter((value): value is string => Boolean(value))
      .join(" | ");

    return `HTTP ${response.status}: ${(details || "no details").slice(0, 300)}`;
  } catch {
    return `HTTP ${response.status}`;
  }
}

export async function responseId(response: Response): Promise<string | undefined> {
  try {
    const body = (await response.json()) as { id?: string };
    return typeof body.id === "string" ? body.id : undefined;
  } catch {
    return undefined;
  }
}

export function describeError(error: unknown): string {
  if (error instanceof Error) return `${error.name}: ${error.message}`.slice(0, 200);
  return "unknown error";
}
