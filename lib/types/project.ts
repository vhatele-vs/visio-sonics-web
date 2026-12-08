export interface FeaturedProject {
  id: string;
  title: string;
  location: string;
  description: string;
  image: string;
  href: string;
}

export interface ProjectRoom {
  room: string;
  narrative: string;
  image?: string;
  imageAlt?: string;
}

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  location: string;
  category: string;
  year: string;
  client?: string;

  heroImage: string;
  heroImageAlt?: string;
  gallery: string[];
  /** Alt text aligned by index with `gallery`; missing entries fall back to a generic label. */
  galleryAlts?: Array<string | undefined>;
  rooms?: ProjectRoom[];

  seoTitle?: string;
  seoDescription?: string;
  /** ISO timestamp of the last CMS edit, used for the sitemap. */
  updatedAt?: string;

  summary: string;

  challenge: string;
  solution: string;
  outcome: string;

  technologies: string[];
}