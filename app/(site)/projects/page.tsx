import type { Metadata } from "next";

import ProjectsHero from "@/components/sections/projects/ProjectsHero";
import FeaturedProjects from "@/components/sections/projects/FeaturedProjects";
import Industries from "@/components/sections/projects/Industries";
import ProjectMethod from "@/components/sections/projects/ProjectMethod";
import ClientConfidence from "@/components/sections/projects/ClientConfidence";
import ProjectsCTA from "@/components/sections/projects/ProjectsCTA";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Engineering Projects",
  description:
    "Explore selected Visio Sonics projects where architecture, technology, and human experience are engineered into seamless environments.",
  path: "/projects",
  socialTitle: "Engineering Projects | Visio Sonics",
});

export default function ProjectsPage() {
  return (
    <>
      <ProjectsHero />
      <FeaturedProjects />
      <Industries />
      <ProjectMethod />
      <ClientConfidence />
      <ProjectsCTA />
    </>
  );
}