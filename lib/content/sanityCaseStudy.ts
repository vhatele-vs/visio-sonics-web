import { caseStudies } from "./caseStudies";

const pilotSlug = "luxury-residence";
const query = `*[_type == "caseStudy" && slug.current == $slug][0]{title, category, summary, challenge}`;
const fields = ["title", "category", "summary", "challenge"] as const;

export async function getCaseStudy(slug: string) {
  const local = caseStudies.find((project) => project.slug === slug);
  const projectId = process.env.SANITY_PROJECT_ID;
  const dataset = process.env.SANITY_DATASET;

  if (!local || slug !== pilotSlug || process.env.VERCEL_ENV === "production" ||
      !projectId || !/^[a-z0-9]+$/.test(projectId) ||
      !dataset || !/^[a-z0-9][a-z0-9_-]*$/.test(dataset)) {
    return local;
  }

  const url = new URL(`https://${projectId}.api.sanity.io/v2025-02-19/data/query/${dataset}`);
  url.searchParams.set("query", query);
  url.searchParams.set("$slug", JSON.stringify(slug));
  url.searchParams.set("perspective", "published");

  try {
    const response = await fetch(url, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) return local;

    const { result } = await response.json() as { result?: Partial<Record<typeof fields[number], unknown>> | null };
    if (!result) return local;

    const project = { ...local };
    for (const field of fields) {
      const value = result[field];
      if (typeof value === "string" && value.trim()) project[field] = value.trim();
    }
    return project;
  } catch {
    return local;
  }
}
