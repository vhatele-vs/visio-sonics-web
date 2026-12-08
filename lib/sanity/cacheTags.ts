/**
 * Cache tags attached to Sanity fetches. The content loaders and the
 * revalidation webhook both use these helpers, so a tag can never drift out of
 * sync between the place it is set and the place it is invalidated.
 */
export const caseStudiesTag = "sanity:caseStudies";
export const servicePagesTag = "sanity:servicePages";

export const caseStudyTag = (slug: string) => `sanity:caseStudy:${slug}`;
export const servicePageTag = (slug: string) => `sanity:servicePage:${slug}`;

/** Maps a changed Sanity document to the cache tags that must be refreshed. */
export function tagsForDocument(type: string, slug?: string): string[] {
  if (type === "caseStudy") return [caseStudiesTag, ...(slug ? [caseStudyTag(slug)] : [])];
  if (type === "servicePage") return [servicePagesTag, ...(slug ? [servicePageTag(slug)] : [])];
  return [];
}
