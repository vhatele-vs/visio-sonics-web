export const CASE_STUDIES_QUERY = `*[_type == "caseStudy"] | order(publishedAt desc) {
  _id, title, "slug": slug.current, category, location, year, summary,
  "heroImage": heroImage.asset->url,
  "heroImageAlt": heroImage.alt,
  "gallery": gallery[]{"url": asset->url, alt},
  challenge, solution, outcome,
  roomBreakdown[]{room, narrative, imageAlt, "image": image.asset->url},
  technologies
}`;

export const CASE_STUDY_BY_SLUG_QUERY = `*[_type == "caseStudy" && slug.current == $slug][0] {
  _id, title, "slug": slug.current, category, location, year, summary,
  "heroImage": heroImage.asset->url,
  "heroImageAlt": heroImage.alt,
  "gallery": gallery[]{"url": asset->url, alt},
  challenge, solution, outcome,
  roomBreakdown[]{room, narrative, imageAlt, "image": image.asset->url},
  technologies, seoTitle, seoDescription
}`;

export const SERVICE_PAGES_QUERY = `*[_type == "servicePage"] | order(publishedAt desc) {
  _id, title, "slug": slug.current, eyebrow, summary,
  "heroImage": heroImage.asset->url,
  "heroImageAlt": heroImage.alt,
  intro, sections[]{heading, body, imageAlt, "image": image.asset->url},
  seoTitle, seoDescription
}`;

export const SERVICE_PAGE_BY_SLUG_QUERY = `*[_type == "servicePage" && slug.current == $slug][0] {
  _id, title, "slug": slug.current, eyebrow, summary,
  "heroImage": heroImage.asset->url,
  "heroImageAlt": heroImage.alt,
  intro, sections[]{heading, body, imageAlt, "image": image.asset->url},
  seoTitle, seoDescription
}`;
