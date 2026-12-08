import type { ReactNode } from "react";

type StatusMessageProps = {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
};

/** Full-height message used by the 404 and error pages. Renders the page's single h1. */
export function StatusMessage({ eyebrow, title, description, children }: StatusMessageProps) {
  return (
    <section className="flex min-h-[80vh] items-center bg-background pb-[var(--vs-section-space)] pt-[var(--vs-hero-top)]">
      <div className="site-container">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-accent">{eyebrow}</p>
        <h1 className="mt-6 max-w-3xl font-display text-[clamp(2.25rem,5vw,4.5rem)] font-normal leading-[1.1] tracking-tight text-white text-balance">
          {title}
        </h1>
        <p className="mt-8 max-w-xl text-base leading-8 text-muted md:text-lg">{description}</p>
        {children ? <div className="mt-12 flex flex-wrap gap-4">{children}</div> : null}
      </div>
    </section>
  );
}
