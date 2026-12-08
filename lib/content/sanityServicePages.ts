import type { PortableTextBlock } from "@portabletext/react";

import { servicePageTag, servicePagesTag } from "@/lib/sanity/cacheTags";
import { sanityClient } from "@/lib/sanity/client";
import { SERVICE_PAGES_QUERY, SERVICE_PAGE_BY_SLUG_QUERY } from "@/lib/sanity/queries";

export type ServicePageContent = {
  _id: string;
  title: string;
  slug: string;
  eyebrow?: string;
  summary: string;
  heroImage?: string;
  heroImageAlt?: string;
  intro?: PortableTextBlock[];
  sections?: Array<{ heading: string; body: PortableTextBlock[]; image?: string; imageAlt?: string }>;
  seoTitle?: string;
  seoDescription?: string;
  /** ISO timestamp of the last CMS edit, used for the sitemap. */
  updatedAt?: string;
};

function isUsableSlug(slug?: string): slug is string {
  return Boolean(slug && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug));
}

export async function getPublishedServicePages(): Promise<ServicePageContent[]> {
  if (!sanityClient) return [];
  try {
    const pages = await sanityClient.fetch<ServicePageContent[]>(SERVICE_PAGES_QUERY, {}, { next: { revalidate: 300, tags: [servicePagesTag] } });
    return (pages || []).filter((page) => isUsableSlug(page.slug) && Boolean(page.title) && Boolean(page.summary));
  } catch (error) {
    console.error("Sanity service pages could not be loaded.", error);
    return [];
  }
}

export async function getServicePage(slug: string): Promise<ServicePageContent | null> {
  if (!sanityClient || !isUsableSlug(slug)) return null;
  try {
    return await sanityClient.fetch<ServicePageContent | null>(SERVICE_PAGE_BY_SLUG_QUERY, { slug }, { next: { revalidate: 300, tags: [servicePageTag(slug)] } });
  } catch (error) {
    console.error("Sanity service page could not be loaded.", error);
    return null;
  }
}
