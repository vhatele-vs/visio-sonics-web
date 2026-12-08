import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import { cache } from "react";

import PageHero from "@/components/ui/PageHero";
import EditorialIntro from "@/components/sections/EditorialIntro";
import CTASection from "@/components/ui/CTASection";
import { Container, Section } from "@/components/layout";

import { getCaseStudy, getPublishedCaseStudies } from "@/lib/content/sanityCaseStudy";
import { pageMetadata } from "@/lib/seo/metadata";

const loadCaseStudy = cache(getCaseStudy);

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export const revalidate = 300;

export async function generateStaticParams() {
  const projects = await getPublishedCaseStudies();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  const project = await loadCaseStudy(slug);

  if (!project) {
    return {
      title: { absolute: "Project Not Found | Visio Sonics" },
      robots: { index: false, follow: false },
    };
  }

  return pageMetadata({
    title: project.seoTitle || project.title,
    description: project.seoDescription || project.summary,
    path: `/projects/${project.slug}`,
    socialTitle: project.title,
    type: "article",
    image: {
      url: project.heroImage,
      alt: project.heroImageAlt || `${project.title} — ${project.category}`,
    },
  });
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
        imageAlt={project.heroImageAlt}
      />

      <EditorialIntro
        eyebrow="Project Overview"
        title={project.title}
        body={project.challenge}
      />

      {project.solution ? (
        <EditorialIntro
          eyebrow="A Considered Response"
          title="Designed around the way the home is lived."
          body={project.solution}
        />
      ) : null}

      {project.rooms?.length ? (
        <Section spacing="editorial" className="border-t border-white/10">
          <Container>
            <p className="text-xs uppercase tracking-[0.30em] text-accent">
              Room by Room
            </p>
            <h2 className="mt-6 max-w-3xl font-display text-4xl font-light leading-tight text-white md:text-5xl">
              Every space, considered.
            </h2>

            <div className="mt-16 space-y-20">
              {project.rooms.map((room, index) => (
                <div key={room.room} className="grid gap-10 md:grid-cols-2 md:items-center">
                  <div className={index % 2 ? "md:order-2" : ""}>
                    <h3 className="font-display text-2xl font-light text-white md:text-3xl">
                      {room.room}
                    </h3>
                    <p className="mt-5 max-w-xl text-lg leading-9 text-muted">
                      {room.narrative}
                    </p>
                  </div>

                  {room.image ? (
                    <div className={`relative aspect-4/3 overflow-hidden rounded-sm border border-white/10 ${index % 2 ? "md:order-1" : ""}`}>
                      <Image
                        src={room.image}
                        alt={room.imageAlt || room.room}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      {project.outcome ? (
        <EditorialIntro
          eyebrow="The Result"
          title="Technology, quietly in its place."
          body={project.outcome}
        />
      ) : null}

      {project.gallery.length > 1 ? (
        <section className="border-t border-white/10 py-20" aria-label="Project gallery">
          <div className="site-container grid gap-6 md:grid-cols-2">
            {project.gallery.map((image, index) => (
              <div key={`${image}-${index}`} className="relative aspect-4/3 overflow-hidden rounded-sm border border-white/10">
                <Image
                  src={image}
                  alt={project.galleryAlts?.[index] || `${project.title} — view ${index + 1}`}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </section>
      ) : null}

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
