import { Reveal } from "@/components/motion/Reveal";

interface WhyClosingProps {
  eyebrow?: string;
  title?: string;
  description?: string;
}

export default function WhyClosing({
  eyebrow = "Built on Trust",
  title = "Great technology is never the destination.",
  description = "It is the quiet confidence that every system, every space and every experience has been thoughtfully engineered to enrich the way people live. That is the promise behind every Visio Sonics project.",
}: WhyClosingProps) {
  return (
    <div className="relative overflow-hidden bg-background">

      <div
        aria-hidden="true"
        className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_center,color-mix(in_srgb,var(--vs-accent)_6%,transparent),transparent_72%)]
        "
      />


      <div
        className="site-container
          relative
          py-44
          lg:py-60
          "
      >

        <Reveal className="max-w-5xl" y={36}>

          <span
            className="
              text-[11px]
              uppercase
              tracking-[0.55em]
              text-(--vs-accent)
            "
          >
            {eyebrow}
          </span>


          <div
            aria-hidden="true"
            className="mt-6 h-px w-24 bg-white/10"
          />


          <h3
            className="
              mt-12
              max-w-5xl
              text-5xl
              font-light
              leading-[1.02]
              tracking-[-0.045em]
              text-white
              md:text-6xl
              xl:text-[5.8rem]
            "
          >
            {title}
          </h3>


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


        <Reveal className="mt-24 origin-left" scaleX={0.85} delay={0.25} amount={0}>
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
          delay={0.4}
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
            Architecture • Engineering • Invisible Technology
          </p>

          <p className="text-sm uppercase tracking-[0.3em] text-(--vs-accent)">
            Begin the Conversation
          </p>

        </Reveal>

      </div>

    </div>
  );
}
