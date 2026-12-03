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
  gallery: string[];
  rooms?: ProjectRoom[];

  summary: string;

  challenge: string;
  solution: string;
  outcome: string;

  technologies: string[];
}