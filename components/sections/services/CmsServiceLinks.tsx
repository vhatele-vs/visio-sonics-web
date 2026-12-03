import Link from "next/link";

import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";
import { getPublishedServicePages } from "@/lib/content/sanityServicePages";

export default async function CmsServiceLinks() {
  const pages = await getPublishedServicePages();
  if (!pages.length) return null;

  return (
    <Section spacing="compact">
      <Container>
        <div className="border-t border-white/10 pt-12">
          <p className="text-xs uppercase tracking-[0.30em] text-accent">In Detail</p>
          <h2 className="mt-6 font-display text-3xl font-light leading-tight text-white md:text-4xl">
            Explore each discipline.
          </h2>

          <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {pages.map((page) => (
              <li key={page.slug}>
                <Link
                  href={`/services/${page.slug}`}
                  className="group flex items-baseline justify-between gap-8 py-7 transition-colors"
                >
                  <span className="font-display text-xl font-light text-white transition-colors duration-300 group-hover:text-accent md:text-2xl">
                    {page.title}
                  </span>
                  <span className="hidden max-w-xl text-right text-sm leading-7 text-muted md:block">
                    {page.summary}
                  </span>
                  <span aria-hidden="true" className="text-accent transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
