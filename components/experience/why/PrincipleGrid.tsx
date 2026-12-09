import { Reveal } from "@/components/motion/Reveal";

import PrinciplePanel from "./PrinciplePanel";
import { principles } from "./why.data";

export default function PrincipleGrid() {
  return (
    <div
      id="why-visio-sonics"
      className="
        relative
        isolate
        overflow-hidden
        bg-background
      "
    >

      <div
        className="site-container
          pt-(--vs-editorial-space)
          "
      >

        <Reveal y={32}>

          <span
            className="
              text-[11px]
              uppercase
              tracking-[0.55em]
              text-(--vs-accent)
            "
          >
            The Difference
          </span>


          <div
            aria-hidden="true"
            className="mt-6 h-px w-24 bg-white/10"
          />


          <h2
            id="why-heading"
            className="
              mt-12
              max-w-5xl
              text-[clamp(3rem,5vw,5.5rem)]
              font-light
              leading-[1.02]
              tracking-[-0.045em]
              text-white
            "
          >
            Why
            <br />
            Visio Sonics
          </h2>


          <p
            className="
              mt-12
              max-w-2xl
              text-lg
              leading-10
              text-muted
            "
          >
            We measure our work not by the technology we install,
            but by the experiences that become effortless,
            timeless, and invisible within exceptional architecture.
          </p>

        </Reveal>

      </div>


      <div className="mt-32">

        {principles.map((principle, index) => (
          <PrinciplePanel
            key={principle.id}
            principle={principle}
            reverse={index % 2 === 1}
          />
        ))}

      </div>

    </div>
  );
}
