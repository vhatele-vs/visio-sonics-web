import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/config/site";
import { getPublishedCaseStudies } from "@/lib/content/sanityCaseStudy";
import { getPublishedServicePages } from "@/lib/content/sanityServicePages";

export const revalidate = 3600;

const staticRoutes: MetadataRoute.Sitemap = [
  { url: siteUrl, changeFrequency: "monthly", priority: 1 },
  { url: `${siteUrl}/solutions`, changeFrequency: "monthly", priority: 0.9 },
  { url: `${siteUrl}/services`, changeFrequency: "monthly", priority: 0.9 },
  { url: `${siteUrl}/projects`, changeFrequency: "monthly", priority: 0.8 },
  { url: `${siteUrl}/solutions/luxury-living`, changeFrequency: "monthly", priority: 0.8 },
  { url: `${siteUrl}/projects/luxury-residence`, changeFrequency: "monthly", priority: 0.8 },
  { url: `${siteUrl}/about`, changeFrequency: "yearly", priority: 0.7 },
  { url: `${siteUrl}/contact`, changeFrequency: "yearly", priority: 0.8 },
  { url: `${siteUrl}/privacy`, changeFrequency: "yearly", priority: 0.3 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [caseStudies, servicePages] = await Promise.all([
    getPublishedCaseStudies(),
    getPublishedServicePages(),
  ]);

  const routes = new Map(staticRoutes.map((route) => [route.url, route]));

  for (const project of caseStudies) {
    const url = `${siteUrl}/projects/${project.slug}`;
    if (!routes.has(url)) {
      routes.set(url, {
        url,
        lastModified: project.updatedAt,
        changeFrequency: "yearly",
        priority: 0.7,
      });
    }
  }

  for (const page of servicePages) {
    const url = `${siteUrl}/services/${page.slug}`;
    if (!routes.has(url)) {
      routes.set(url, {
        url,
        lastModified: page.updatedAt,
        changeFrequency: "monthly",
        priority: 0.8,
      });
    }
  }

  return [...routes.values()];
}
