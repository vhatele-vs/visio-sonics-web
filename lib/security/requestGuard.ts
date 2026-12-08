/**
 * Lightweight in-memory abuse guards for the enquiry Server Action.
 *
 * Limitation: state lives in one server instance's memory, so on serverless
 * hosting each warm instance counts separately and state resets on cold start.
 * This slows casual spam and double submissions; Cloudflare Turnstile is the
 * primary bot defence.
 */

const MAX_TRACKED_KEYS = 1000;

const hits = new Map<string, number[]>();
const submitted = new Map<string, number>();

function prune<T>(store: Map<string, T>) {
  if (store.size <= MAX_TRACKED_KEYS) return;
  const oldest = store.keys().next();
  if (!oldest.done) store.delete(oldest.value);
}

/** Records a hit and returns true when `key` exceeded `limit` within `windowMs`. */
export function isRateLimited(key: string, limit: number, windowMs: number, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);

  if (recent.length >= limit) {
    hits.set(key, recent);
    return true;
  }

  recent.push(now);
  hits.set(key, recent);
  prune(hits);
  return false;
}

/** True when the same fingerprint was already accepted within `ttlMs`. */
export function wasRecentlySubmitted(fingerprint: string, ttlMs: number, now = Date.now()): boolean {
  const at = submitted.get(fingerprint);
  return at !== undefined && now - at < ttlMs;
}

export function rememberSubmission(fingerprint: string, now = Date.now()) {
  submitted.set(fingerprint, now);
  prune(submitted);
}
