import Image from "next/image";
import Link from "next/link";
import { getPublishedCaseStudies } from "@/lib/content/sanityCaseStudy";
import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";
import Heading from "@/components/ui/Heading";

export default async function SanityFeaturedProjects() {
  const projects = (await getPublishedCaseStudies()).filter((project) => project.heroImage);

  if (!projects.length) return null;

  const single = projects.length === 1;

  return (
    <Section id="featured-projects" spacing="editorial">
      <Container>
        <Heading
          eyebrow="SELECTED WORK"
          title="Spaces shaped around living."
          description="Each commission begins with how a place should feel, then brings every quiet detail into harmony."
          align="left"
        />

        {single ? (
          <article className="mt-16">
            <Link href={`/projects/${projects[0].slug}`} aria-label={`View ${projects[0].title}`} className="group block">
              <div className="relative aspect-[16/9] overflow-hidden rounded-sm border border-white/10">
                <Image
                  src={projects[0].heroImage}
                  alt={projects[0].title}
                  fill
                  sizes="(min-width: 1280px) 78rem, 92vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.02]"
                />
              </div>
              <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-8 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-accent">
                    {projects[0].category}
                    {projects[0].location ? ` · ${projects[0].location}` : ""}
                  </p>
                  <h3 className="mt-4 font-display text-3xl font-light text-white md:text-4xl">
                    {projects[0].title}
                  </h3>
                </div>
                <p className="max-w-xl text-sm leading-7 text-muted md:text-right">
                  {projects[0].summary}
                </p>
                <p className="text-sm text-accent md:text-right">
                  View the project <span aria-hidden="true">→</span>
                </p>
              </div>
            </Link>
          </article>
        ) : (
          <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((project) => (
              <article key={project.slug} className="group">
                <Link href={`/projects/${project.slug}`} aria-label={`View ${project.title}`}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-white/10">
                    <Image
                      src={project.heroImage}
                      alt={project.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                </Link>
                <div className="mt-6 border-t border-white/10 pt-6">
                  <p className="text-xs uppercase tracking-[0.25em] text-accent">
                    {project.category}
                    {project.location ? ` · ${project.location}` : ""}
                  </p>
                  <h3 className="mt-4 font-display text-2xl font-light text-white">{project.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{project.summary}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </Container>
    </Section>
  );
}
