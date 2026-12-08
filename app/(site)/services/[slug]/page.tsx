import type { Metadata } from "next";
import { cache } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import CTASection from "@/components/ui/CTASection";
import PortableBody from "@/components/ui/PortableBody";
import { Container, Section } from "@/components/layout";
import { getPublishedServicePages, getServicePage } from "@/lib/content/sanityServicePages";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 300;
const loadServicePage = cache(getServicePage);

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const pages = await getPublishedServicePages();
  return pages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = await loadServicePage(slug);

  if (!page) {
    return {
      title: { absolute: "Service Not Found | Visio Sonics" },
      robots: { index: false, follow: false },
    };
  }

  return pageMetadata({
    title: page.seoTitle || page.title,
    description: page.seoDescription || page.summary,
    path: `/services/${page.slug}`,
    socialTitle: page.title,
    image: page.heroImage
      ? { url: page.heroImage, alt: page.heroImageAlt || page.title }
      : undefined,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const page = await loadServicePage(slug);

  if (!page) notFound();

  return (
    <>
      <PageHero
        eyebrow={page.eyebrow || "Our Services"}
        title={page.title}
        description={page.summary}
        image={page.heroImage}
        imageAlt={page.heroImageAlt}
      />

      {page.intro?.length ? (
        <Section spacing="editorial">
          <Container size="narrow">
            <div className="max-w-3xl">
              <PortableBody value={page.intro} />
            </div>
          </Container>
        </Section>
      ) : null}

      {page.sections?.map((section, index) => (
        <Section key={`${section.heading}-${index}`} spacing="editorial" className="border-t border-white/10">
          <Container>
            <div className="grid gap-10 md:grid-cols-2 md:items-center">
              <div className={index % 2 ? "md:order-2" : ""}>
                <p className="text-xs uppercase tracking-[0.25em] text-accent">{page.title}</p>
                <h2 className="mt-5 font-display text-3xl font-light leading-tight text-white md:text-5xl">
                  {section.heading}
                </h2>
                <PortableBody value={section.body} />
              </div>

              {section.image ? (
                <div className={`relative aspect-4/3 overflow-hidden rounded-sm border border-white/10 ${index % 2 ? "md:order-1" : ""}`}>
                  <Image
                    src={section.image}
                    alt={section.imageAlt || section.heading}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              ) : null}
            </div>
          </Container>
        </Section>
      ))}

      <CTASection
        eyebrow="A considered beginning"
        title="Let’s shape a system around the way you live."
        description="Tell us what matters to you. We’ll begin with a conversation, not a specification."
        primaryLabel="Start a Conversation"
        primaryHref="/contact"
      />
    </>
  );
}
