import { Reveal } from "@/components/motion/Reveal";

import type { Principle } from "./why.data";

interface PrinciplePanelProps {
  principle: Principle;
  reverse?: boolean;
}

export default function PrinciplePanel({
  principle,
  reverse = false,
}: PrinciplePanelProps) {
  const number = String(principle.id).padStart(2, "0");

  return (
    <div
      className="
        relative
        isolate
        overflow-hidden
        bg-background
      "
    >

      <div
        aria-hidden="true"
        className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_center,color-mix(in_srgb,var(--vs-accent)_5%,transparent),transparent_72%)]
        "
      />


      <div
        className="site-container
          relative
          py-(--vs-editorial-space)
          "
      >

        <div
          className={[
            "grid items-center gap-20 xl:grid-cols-12",
            reverse ? "xl:[&>*:first-child]:order-2" : "",
          ].join(" ")}
        >

          <Reveal className="xl:col-span-3" x={reverse ? 40 : -40}>
            <span
              aria-hidden="true"
              className="
                text-[9rem]
                font-extralight
                leading-none
                tracking-[-0.08em]
                text-white/[0.035]
                md:text-[11rem]
                xl:text-[13rem]
              "
            >
              {number}
            </span>
          </Reveal>


          <Reveal className="xl:col-span-9" x={reverse ? -40 : 40} delay={0.15}>

            <span
              className="
                text-[11px]
                uppercase
                tracking-[0.55em]
                text-(--vs-accent)
              "
            >
              Principle {number}
            </span>


            <div
              aria-hidden="true"
              className="mt-6 h-px w-24 bg-white/10"
            />


            <h3
              className="
                mt-10
                max-w-4xl
                text-balance
                text-5xl
                font-light
                leading-[1.02]
                tracking-[-0.045em]
                text-white
                md:text-6xl
                xl:text-[5.5rem]
              "
            >
              {principle.title}
            </h3>


            <p
              className="
                mt-12
                max-w-2xl
                text-lg
                leading-10
                text-muted
              "
            >
              {principle.statement}
            </p>


            <div
              aria-hidden="true"
              className="
                mt-16
                h-px
                w-32
                bg-gradient-to-r
                from-(--vs-accent)/60
                to-transparent
              "
            />

          </Reveal>

        </div>

      </div>

    </div>
  );
}
