// Listing queries return only the fields cards, links and the sitemap need.
// Detail queries (…_BY_SLUG_QUERY) return the full document for one page.
// `publishedAt` is optional in the schema, so fall back to the creation date.
const NEWEST_FIRST = "order(coalesce(publishedAt, _createdAt) desc)";

export const CASE_STUDIES_QUERY = `*[_type == "caseStudy" && defined(slug.current)] | ${NEWEST_FIRST} {
  title, "slug": slug.current, category, location, year, summary,
  "heroImage": heroImage.asset->url,
  "updatedAt": _updatedAt
}`;

export const CASE_STUDY_BY_SLUG_QUERY = `*[_type == "caseStudy" && slug.current == $slug][0] {
  _id, title, "slug": slug.current, category, location, year, summary,
  "heroImage": heroImage.asset->url,
  "heroImageAlt": heroImage.alt,
  "gallery": gallery[]{"url": asset->url, alt},
  challenge, solution, outcome,
  roomBreakdown[]{room, narrative, imageAlt, "image": image.asset->url},
  technologies, seoTitle, seoDescription,
  "updatedAt": _updatedAt
}`;

export const SERVICE_PAGES_QUERY = `*[_type == "servicePage" && defined(slug.current)] | ${NEWEST_FIRST} {
  _id, title, "slug": slug.current, summary,
  "updatedAt": _updatedAt
}`;

export const SERVICE_PAGE_BY_SLUG_QUERY = `*[_type == "servicePage" && slug.current == $slug][0] {
  _id, title, "slug": slug.current, eyebrow, summary,
  "heroImage": heroImage.asset->url,
  "heroImageAlt": heroImage.alt,
  intro, sections[]{heading, body, imageAlt, "image": image.asset->url},
  seoTitle, seoDescription,
  "updatedAt": _updatedAt
}`;
