"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Pause, Play } from "lucide-react";

interface ExperienceSplitProps {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  /**
   * Optional short, silent loop (MP4/H.264). The still image is the poster and
   * the fallback: if the file is missing or fails to load, the image is shown
   * instead. A pause control is provided because the film loops automatically.
   */
  video?: string;
  reverse?: boolean;
}

export default function ExperienceSplit({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  video,
  reverse = false,
}: ExperienceSplitProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const pausedByVisitor = useRef(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const showVideo = Boolean(video) && !videoFailed;

  useEffect(() => {
    const element = videoRef.current;
    if (!showVideo || !element) return;

    // Ensure the muted flag is set as a property, not only an attribute, so
    // browser autoplay policies permit playback.
    element.muted = true;

    // Start when the frame is in view, pause when it leaves. The threshold is
    // low enough that the film begins as soon as it is meaningfully visible.
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          element.pause();
        } else if (!reducedMotion.matches && !pausedByVisitor.current) {
          element.play().catch(() => setIsPlaying(false));
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [showVideo]);

  function togglePlayback() {
    const element = videoRef.current;
    if (!element) return;

    if (element.paused) {
      pausedByVisitor.current = false;
      element.play().catch(() => setIsPlaying(false));
    } else {
      pausedByVisitor.current = true;
      element.pause();
    }
  }

  return (
    <section className="relative overflow-hidden bg-background">
      <div className="site-container py-[var(--vs-editorial-space)] ">

        <div
          className={[
            "grid items-center gap-20 xl:grid-cols-12",
            reverse ? "xl:[&>*:first-child]:order-2" : "",
          ].join(" ")}
        >

          {/* Editorial Content */}

          <motion.div
            initial={{
              opacity: 0,
              x: reverse ? 40 : -40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.35,
            }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="xl:col-span-5"
          >

            <span
              className="
                text-[11px]
                uppercase
                tracking-[0.55em]
                text-[var(--vs-accent)]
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

          </motion.div>


          {/* Architectural Image / Film */}

          <motion.div
            initial={{
              opacity: 0,
              x: reverse ? -40 : 40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.35,
            }}
            transition={{
              delay: 0.15,
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="xl:col-span-7"
          >

            <div
              className="
                relative
                aspect-[16/10]
                overflow-hidden
                rounded-[40px]
              "
            >

              {showVideo ? (
                <video
                  ref={videoRef}
                  src={video}
                  poster={image}
                  muted
                  loop
                  playsInline
                  preload="none"
                  disablePictureInPicture
                  aria-hidden="true"
                  tabIndex={-1}
                  onError={() => setVideoFailed(true)}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  className="
                    absolute
                    inset-0
                    h-full
                    w-full
                    object-cover
                  "
                />
              ) : (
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
              )}


              <div
                aria-hidden="true"
                className="
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-black/15
                  via-transparent
                  to-transparent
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
                "
              />

              {showVideo ? (
                <button
                  type="button"
                  onClick={togglePlayback}
                  aria-label={isPlaying ? "Pause film" : "Play film"}
                  className="
                    absolute
                    bottom-4
                    right-4
                    z-10
                    flex
                    size-10
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-white/20
                    bg-black/40
                    text-white
                    backdrop-blur
                    transition-colors
                    duration-300
                    hover:border-[var(--vs-accent)]
                    hover:text-[var(--vs-accent)]
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-[var(--vs-accent)]
                  "
                >
                  {isPlaying ? (
                    <Pause size={15} aria-hidden="true" />
                  ) : (
                    <Play size={15} aria-hidden="true" />
                  )}
                </button>
              ) : null}

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
