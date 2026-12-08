import Image from "next/image";
import type { ReactNode } from "react";

import {
  Container,
  Heading,
  Section,
} from "@/components/layout";

export interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  image?: string;
  /** Describes the photograph. Leave empty when it is purely decorative, so screen readers do not repeat the heading. */
  imageAlt?: string;
  children?: ReactNode;
}

export default function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt = "",
  children,
}: PageHeroProps) {
  return (
    <Section
      spacing="hero"
      className="relative overflow-hidden border-b border-(--vs-border) bg-background text-foreground"
    >
      {image && (
        <>
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-60"
          />

          <div className="absolute inset-0 bg-black/55" />
        </>
      )}

      <Container
        className="relative z-10 flex min-h-[min(45vh,28rem)] items-center"
      >
        <div className="max-w-4xl">

          <Heading
            eyebrow={eyebrow}
            title={title}
            description={description}
            as="h1"
            variant="hero"
          />

          {children && (
            <div className="mt-12">
              {children}
            </div>
          )}

        </div>
      </Container>
    </Section>
  );
}
