import { caseStudies } from "./caseStudies";
import type { ProjectCaseStudy, ProjectRoom } from "@/lib/types/project";
import { caseStudiesTag, caseStudyTag } from "@/lib/sanity/cacheTags";
import { sanityClient } from "@/lib/sanity/client";
import { CASE_STUDIES_QUERY, CASE_STUDY_BY_SLUG_QUERY } from "@/lib/sanity/queries";

type CmsGalleryImage = { url?: string; alt?: string } | null;
type CmsRoom = {
  room?: string;
  narrative?: string;
  image?: string;
  imageAlt?: string;
} | null;

type CmsCaseStudy = {
  title?: string;
  slug?: string;
  category?: string;
  location?: string;
  year?: number;
  summary?: string;
  heroImage?: string;
  heroImageAlt?: string;
  gallery?: CmsGalleryImage[];
  challenge?: string;
  solution?: string;
  outcome?: string;
  roomBreakdown?: CmsRoom[];
  technologies?: string[];
  seoTitle?: string;
  seoDescription?: string;
  updatedAt?: string;
};

type Gallery = { urls: string[]; alts: Array<string | undefined> };

/** Keeps each image's alt text aligned with its URL, dropping entries without an image. */
function galleryFrom(images?: CmsGalleryImage[]): Gallery {
  const usable = (images ?? []).filter((image): image is NonNullable<CmsGalleryImage> & { url: string } =>
    Boolean(image?.url),
  );
  return { urls: usable.map((image) => image.url), alts: usable.map((image) => image.alt || undefined) };
}

function roomsFrom(rooms?: CmsRoom[]): ProjectRoom[] {
  return (rooms ?? [])
    .filter((room): room is NonNullable<CmsRoom> => Boolean(room?.room && room.narrative))
    .map((room) => ({
      room: room.room as string,
      narrative: room.narrative as string,
      image: room.image,
      imageAlt: room.imageAlt,
    }));
}

function applyCms(local: ProjectCaseStudy, remote: CmsCaseStudy): ProjectCaseStudy {
  const gallery = galleryFrom(remote.gallery);
  const rooms = roomsFrom(remote.roomBreakdown);

  return {
    ...local,
    title: remote.title || local.title,
    category: remote.category || local.category,
    location: remote.location || local.location,
    year: remote.year ? String(remote.year) : local.year,
    summary: remote.summary || local.summary,
    heroImage: remote.heroImage || local.heroImage,
    heroImageAlt: remote.heroImageAlt || undefined,
    gallery: gallery.urls.length ? gallery.urls : remote.heroImage ? [remote.heroImage] : local.gallery,
    galleryAlts: gallery.urls.length ? gallery.alts : undefined,
    seoTitle: remote.seoTitle || undefined,
    seoDescription: remote.seoDescription || undefined,
    updatedAt: remote.updatedAt,
    rooms: rooms.length ? rooms : local.rooms,
    challenge: remote.challenge || local.challenge,
    solution: remote.solution || local.solution,
    outcome: remote.outcome || local.outcome,
    technologies: remote.technologies?.length ? remote.technologies : local.technologies,
  };
}

function isUsableSlug(slug?: string): slug is string {
  return Boolean(slug && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug));
}

function cmsOnlyCaseStudy(entry: CmsCaseStudy, slug: string): ProjectCaseStudy | null {
  if (!entry.title || !entry.summary || !isUsableSlug(slug)) return null;
  const gallery = galleryFrom(entry.gallery);
  const rooms = roomsFrom(entry.roomBreakdown);

  return {
    slug: entry.slug || slug,
    title: entry.title,
    location: entry.location || "South Africa",
    category: entry.category || "Residential",
    year: entry.year ? String(entry.year) : "",
    heroImage: entry.heroImage || gallery.urls[0] || "/images/projects/luxury-residence.webp",
    heroImageAlt: entry.heroImageAlt || undefined,
    gallery: gallery.urls.length ? gallery.urls : entry.heroImage ? [entry.heroImage] : [],
    galleryAlts: gallery.urls.length ? gallery.alts : undefined,
    seoTitle: entry.seoTitle || undefined,
    seoDescription: entry.seoDescription || undefined,
    updatedAt: entry.updatedAt,
    rooms: rooms.length ? rooms : undefined,
    summary: entry.summary,
    challenge: entry.challenge || entry.summary,
    solution: entry.solution || "",
    outcome: entry.outcome || "",
    technologies: entry.technologies || [],
  };
}

export async function getPublishedCaseStudies(): Promise<ProjectCaseStudy[]> {
  if (!sanityClient) return caseStudies;

  try {
    const remote = await sanityClient.fetch<CmsCaseStudy[]>(
      CASE_STUDIES_QUERY,
      {},
      { next: { revalidate: 300, tags: [caseStudiesTag] } },
    );
    if (!remote?.length) return caseStudies;

    const projects = new Map<string, ProjectCaseStudy>();
    for (const entry of remote) {
      if (!isUsableSlug(entry.slug) || projects.has(entry.slug)) continue;
      const fallback = caseStudies.find((project) => project.slug === entry.slug);
      const project = fallback ? applyCms(fallback, entry) : cmsOnlyCaseStudy(entry, entry.slug);
      if (project) projects.set(project.slug, project);
    }
    for (const local of caseStudies) {
      if (!projects.has(local.slug)) projects.set(local.slug, local);
    }
    return [...projects.values()];
  } catch (error) {
    console.error("Sanity case studies could not be loaded.", error);
    return caseStudies;
  }
}

export async function getCaseStudy(slug: string) {
  const local = caseStudies.find((project) => project.slug === slug);
  if (!sanityClient || !isUsableSlug(slug)) return local;

  try {
    const remote = await sanityClient.fetch<CmsCaseStudy | null>(
      CASE_STUDY_BY_SLUG_QUERY,
      { slug },
      { next: { revalidate: 300, tags: [caseStudyTag(slug)] } },
    );

    if (remote && local) return applyCms(local, remote);
    if (remote) return cmsOnlyCaseStudy(remote, slug);
  } catch (error) {
    console.error("Sanity case study could not be loaded.", error);
  }

  return local;
}
