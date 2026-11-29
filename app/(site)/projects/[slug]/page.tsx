import { notFound } from "next/navigation";
import type { Metadata } from "next";

import PageHero from "@/components/ui/PageHero";
import EditorialIntro from "@/components/sections/EditorialIntro";
import CTASection from "@/components/ui/CTASection";

import { caseStudies } from "@/lib/content/caseStudies";
import { getCaseStudy } from "@/lib/content/sanityCaseStudy";
import { cache } from "react";

const loadCaseStudy = cache(getCaseStudy);

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return caseStudies.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  const project = await loadCaseStudy(slug);

  if (!project) {
    return {
      title: "Project Not Found | Visio Sonics",
    };
  }

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function ProjectPage({
  params,
}: Props) {
  const { slug } = await params;

  const project = await loadCaseStudy(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <PageHero
        eyebrow={project.category}
        title={project.title}
        description={project.summary}
        image={project.heroImage}
      />

      <EditorialIntro
        eyebrow="Project Overview"
        title={project.title}
        body={project.challenge}
      />

      <CTASection
        eyebrow="Start Your Project"
        title="Planning something exceptional?"
        description="Our team designs technology around architecture, lifestyle and performance."
        primaryLabel="Schedule a Consultation"
        primaryHref="/contact"
      />
    </>
  );
}
