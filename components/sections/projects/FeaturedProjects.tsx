import Image from "next/image";
import Link from "next/link";

import { featuredProjects } from "@/lib/content/projects";
import { getPublishedCaseStudies } from "@/lib/content/sanityCaseStudy";

import {
  Container,
  Heading,
  Section,
} from "@/components/layout";

import { Card } from "@/components/ui";

export default async function FeaturedProjects() {
  const caseStudies = await getPublishedCaseStudies();
  const bySlug = new Map(caseStudies.map((project) => [project.slug, project]));

  // Keep the curated three-card composition, enriching each card with
  // published CMS copy where a matching case study exists.
  const curated = featuredProjects.items.map((project) => {
    const match = bySlug.get(project.href.replace("/projects/", ""));
    if (!match) return project;
    return {
      ...project,
      title: match.title,
      category: match.category,
      location: match.location,
      image: match.heroImage,
      description: match.summary,
    };
  });

  const curatedSlugs = new Set(curated.map((project) => project.href.replace("/projects/", "")));
  const additional = caseStudies
    .filter((project) => !curatedSlugs.has(project.slug))
    .map((project) => ({
      id: project.slug,
      title: project.title,
      category: project.category,
      location: project.location,
      image: project.heroImage,
      href: `/projects/${project.slug}`,
      description: project.summary,
    }));

  const items = [...curated, ...additional];

  return (
    <Section spacing="editorial">
      <Container>

        <Heading
          title={featuredProjects.heading}
          description={featuredProjects.description}
          align="left"
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-3">

          {items.map((project) => (

            <Card key={project.id}>

              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">

                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover transition duration-500 hover:scale-105"
                />

              </div>

              <div className="mt-6">

                <p className="text-xs uppercase tracking-[0.25em] text-muted">

                  {project.category}

                </p>

                <h3 className="mt-3 text-2xl font-light">

                  {project.title}

                </h3>

                <p className="mt-2 text-sm text-muted">

                  {project.location}

                </p>

                <p className="mt-6 leading-relaxed text-muted">

                  {project.description}

                </p>

                <Link href={project.href} className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline">
                  {project.href.startsWith("/projects/") ? "View project" : "Discuss a similar project"}
                  <span aria-hidden="true"> →</span>
                </Link>

              </div>

            </Card>

          ))}

        </div>

      </Container>
    </Section>
  );
}
