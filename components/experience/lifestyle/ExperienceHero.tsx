import { Reveal } from "@/components/motion/Reveal";

interface ExperienceHeroProps {
  eyebrow: string;
  title: string;
  description: string;
}

export default function ExperienceHero({
  eyebrow,
  title,
  description,
}: ExperienceHeroProps) {
  return (
    <section className="relative overflow-hidden bg-background">

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,color-mix(in_srgb,var(--vs-accent)_6%,transparent),transparent_72%)]" />

      <div className="site-container relative py-(--vs-editorial-space) ">

        <Reveal y={32}>
          <span className="text-[11px] uppercase tracking-[0.55em] text-(--vs-accent)">
            {eyebrow}
          </span>

          <div
            aria-hidden="true"
            className="mt-6 h-px w-24 bg-white/10"
          />
        </Reveal>


        <div className="h-28 lg:h-40" />


        <Reveal
          as="h2"
          y={42}
          duration={0.9}
          className="
            max-w-6xl
            text-[clamp(2.8rem,5vw,5.8rem)]
            font-light
            leading-[1.02]
            tracking-[-0.045em]
            text-white
          "
        >
          {title}
        </Reveal>


        <div className="h-16 lg:h-20" />


        <Reveal
          as="p"
          y={36}
          delay={0.15}
          duration={0.9}
          className="
            max-w-2xl
            text-lg
            leading-10
            text-muted
          "
        >
          {description}
        </Reveal>

      </div>
    </section>
  );
}
