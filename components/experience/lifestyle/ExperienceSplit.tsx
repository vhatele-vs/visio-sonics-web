import Image from "next/image";

import { Reveal } from "@/components/motion/Reveal";

import ExperienceFilm from "./ExperienceFilm";

type ExperienceSplitProps = {
  eyebrow: string;
  title: string;
  description: string;
  reverse?: boolean;
} & (
  | { video: string; image?: never; imageAlt?: never }
  | { video?: never; image: string; imageAlt: string }
);

export default function ExperienceSplit({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  video,
  reverse = false,
}: ExperienceSplitProps) {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="site-container py-(--vs-editorial-space) ">

        <div
          className={[
            "grid items-center gap-20 xl:grid-cols-12",
            reverse ? "xl:[&>*:first-child]:order-2" : "",
          ].join(" ")}
        >

          {/* Editorial Content */}

          <Reveal className="xl:col-span-5" x={reverse ? 40 : -40}>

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
              className="
                mt-6
                h-px
                w-20
                bg-white/10
              "
            />


            <h2
              className="
                mt-10
                max-w-xl
                text-[clamp(2.5rem,4vw,4rem)]
                font-light
                leading-[1.04]
                tracking-[-0.045em]
                text-white
              "
            >
              {title}
            </h2>


            <p
              className="
                mt-12
                max-w-lg
                text-lg
                leading-10
                text-muted
              "
            >
              {description}
            </p>

          </Reveal>


          {/* Architectural Image / Film */}

          <Reveal className="xl:col-span-7" x={reverse ? -40 : 40} delay={0.15}>

            <div
              className="
                relative
                aspect-16/10
                overflow-hidden
                rounded-[40px]
              "
            >

              {video ? (
                <ExperienceFilm src={video} />
              ) : image ? (
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  loading="lazy"
                  sizes="
                    (min-width:1280px) 60vw,
                    100vw
                  "
                  className="
                    object-cover
                    transition-transform
                    duration-700
                    hover:scale-[1.03]
                  "
                />
              ) : null}


              <div
                aria-hidden="true"
                className="
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-black/15
                  via-transparent
                  to-transparent
                  pointer-events-none
                "
              />


              <div
                aria-hidden="true"
                className="
                  absolute
                  inset-0
                  rounded-[40px]
                  ring-1
                  ring-inset
                  ring-white/10
                  pointer-events-none
                "
              />

            </div>

          </Reveal>

        </div>

      </div>
    </section>
  );
}
