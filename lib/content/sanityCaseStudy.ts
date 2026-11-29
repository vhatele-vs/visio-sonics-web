import { caseStudies } from "./caseStudies";

export const sanityCaseStudySlug = "luxury-residence";
const documentId = "caseStudy-luxury-residence";
const query = `*[_id == $id && _type == "caseStudy" && slug.current == $slug][0]{title, category, summary, challenge}`;
const fields = ["title", "category", "summary", "challenge"] as const;
type CaseStudyCopy = Partial<Record<(typeof fields)[number], string>>;

export async function getPublishedCaseStudyCopy(): Promise<CaseStudyCopy | null> {
  const projectId = process.env.SANITY_PROJECT_ID;
  const dataset = process.env.SANITY_DATASET;

  if (process.env.VERCEL_ENV === "production" ||
      !projectId || !/^[a-z0-9]+$/.test(projectId) ||
      !dataset || !/^[a-z0-9][a-z0-9_-]*$/.test(dataset)) {
    return null;
  }

  const url = new URL(`https://${projectId}.api.sanity.io/v2025-02-19/data/query/${dataset}`);
  url.searchParams.set("query", query);
  url.searchParams.set("$id", JSON.stringify(documentId));
  url.searchParams.set("$slug", JSON.stringify(sanityCaseStudySlug));
  url.searchParams.set("perspective", "published");

  try {
    const response = await fetch(url, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) return null;

    const { result } = await response.json() as { result?: Partial<Record<typeof fields[number], unknown>> | null };
    if (!result) return null;

    const copy: CaseStudyCopy = {};
    for (const field of fields) {
      const value = result[field];
      if (typeof value === "string" && value.trim()) copy[field] = value.trim();
    }
    return copy;
  } catch {
    return null;
  }
}

export async function getCaseStudy(slug: string) {
  const local = caseStudies.find((project) => project.slug === slug);
  if (!local || slug !== sanityCaseStudySlug) return local;

  const copy = await getPublishedCaseStudyCopy();
  return copy ? { ...local, ...copy } : local;
}
