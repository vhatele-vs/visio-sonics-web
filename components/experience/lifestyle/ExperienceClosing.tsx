import { Reveal } from "@/components/motion/Reveal";

interface ExperienceClosingProps {
  title: string;
  description: string;
}

export default function ExperienceClosing({
  title,
  description,
}: ExperienceClosingProps) {
  return (
    <section className="relative overflow-hidden bg-background">

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,color-mix(in_srgb,var(--vs-accent)_5%,transparent),transparent_75%)]" />

      <div className="site-container relative py-(--vs-editorial-space) ">

        <Reveal className="max-w-5xl" y={36}>

          <div
            aria-hidden="true"
            className="h-px w-24 bg-white/10"
          />


          <h2
            className="
              mt-12
              max-w-5xl
              text-[clamp(2.8rem,5vw,5.8rem)]
              font-light
              leading-[1.02]
              tracking-[-0.045em]
              text-white
            "
          >
            {title}
          </h2>


          <p
            className="
              mt-12
              max-w-3xl
              text-lg
              leading-10
              text-muted
            "
          >
            {description}
          </p>

        </Reveal>


        <Reveal className="mt-24 origin-left" scaleX={0.85} delay={0.2} amount={0}>
          <div
            aria-hidden="true"
            className="
              h-px
              w-full
              bg-gradient-to-r
              from-(--vs-accent)/70
              via-white/10
              to-transparent
            "
          />
        </Reveal>


        <Reveal
          amount={0}
          delay={0.35}
          className="
            mt-12
            flex
            flex-wrap
            items-center
            justify-between
            gap-6
          "
        >

          <p className="text-sm uppercase tracking-[0.35em] text-muted">
            Intelligent Living • Invisible Technology
          </p>

          <p className="text-sm uppercase tracking-[0.3em] text-(--vs-accent)">
            Engineering
          </p>

        </Reveal>

      </div>
    </section>
  );
}
