import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";

import { tagsForDocument } from "@/lib/sanity/cacheTags";
import { SANITY_SIGNATURE_HEADER, isValidSanitySignature } from "@/lib/security/sanityWebhook";

export const dynamic = "force-dynamic";

type WebhookPayload = { _type?: unknown; slug?: unknown };

/**
 * Sanity webhook: marks cached case study / service page data stale when an
 * editor publishes, so changes appear without waiting for the 5 minute ISR window.
 *
 * Configure the webhook in Sanity (Manage > API > Webhooks):
 *   URL         https://<domain>/api/revalidate
 *   Trigger on  Create, Update, Delete
 *   Filter      _type in ["caseStudy", "servicePage"]
 *   Projection  {_type, "slug": slug.current}
 *   Secret      the value of SANITY_REVALIDATE_SECRET
 */
export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET?.trim();
  if (!secret) {
    console.error("Sanity revalidation rejected: SANITY_REVALIDATE_SECRET is not configured.");
    return NextResponse.json({ message: "Revalidation is not configured" }, { status: 503 });
  }

  const rawBody = await request.text();
  if (!isValidSanitySignature(rawBody, request.headers.get(SANITY_SIGNATURE_HEADER), secret)) {
    return NextResponse.json({ message: "Invalid signature" }, { status: 401 });
  }

  let payload: WebhookPayload;
  try {
    payload = JSON.parse(rawBody) as WebhookPayload;
  } catch {
    return NextResponse.json({ message: "Invalid JSON" }, { status: 400 });
  }

  const type = typeof payload._type === "string" ? payload._type : "";
  const slug = typeof payload.slug === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(payload.slug) ? payload.slug : undefined;
  const tags = tagsForDocument(type, slug);

  if (!tags.length) {
    return NextResponse.json({ message: "No cache tags for this document type", type }, { status: 202 });
  }

  for (const tag of tags) revalidateTag(tag, "max");

  return NextResponse.json({ revalidated: tags });
}
