import { PortableText, type PortableTextComponents, type PortableTextBlock } from "@portabletext/react";

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="mt-6 text-base leading-8 text-muted md:text-lg md:leading-9">{children}</p>
    ),
    h2: ({ children }) => (
      <h2 className="mt-12 font-display text-3xl font-light leading-tight text-white md:text-4xl">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-10 font-display text-2xl font-light leading-tight text-white md:text-3xl">{children}</h3>
    ),
    h4: ({ children }) => (
      <h4 className="mt-8 text-sm font-medium uppercase tracking-[0.20em] text-white">{children}</h4>
    ),
    blockquote: ({ children }) => (
      <blockquote className="mt-10 border-l border-[var(--vs-accent)] pl-6 font-display text-2xl font-light italic leading-relaxed text-white">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="mt-6 space-y-3 pl-5 [&>li]:list-disc [&>li]:text-muted">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="mt-6 space-y-3 pl-5 [&>li]:list-decimal [&>li]:text-muted">{children}</ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => <li className="pl-1 leading-8">{children}</li>,
    number: ({ children }) => <li className="pl-1 leading-8">{children}</li>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-medium text-white">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
    link: ({ children, value }) => {
      const href = typeof value?.href === "string" ? value.href.trim() : "";
      if (!/^(?:https?:\/\/|mailto:|tel:|\/(?![\/\\])|#)/i.test(href)) return <>{children}</>;

      return <a
        href={href}
        className="text-white underline decoration-white/40 underline-offset-4 transition-colors hover:text-[var(--vs-accent)]"
        rel="noreferrer"
      >
        {children}
      </a>;
    },
  },
};

export default function PortableBody({ value }: { value: PortableTextBlock[] }) {
  return <PortableText value={value} components={components} />;
}
