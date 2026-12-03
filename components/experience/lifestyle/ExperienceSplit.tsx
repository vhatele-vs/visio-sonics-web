"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Pause, Play, RotateCcw } from "lucide-react";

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
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasStarted = useRef(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);

  const showVideo = Boolean(video) && !videoFailed;

  useEffect(() => {
    const element = videoRef.current;
    if (!showVideo || !element) return;

    // Set the live muted property for browsers that gate autoplay on it.
    element.muted = true;

    let inView = false;
    let playRequest: Promise<void> | undefined;

    const startInView = () => {
      if (!inView || document.hidden || hasStarted.current || playRequest) return;

      // Let the browser start playback when it can, and request it directly too.
      element.autoplay = true;
      const request = element.play();
      playRequest = request;
      void request.catch(() => {
        if (playRequest === request && element.paused) setIsPlaying(false);
      }).finally(() => {
        if (playRequest === request) playRequest = undefined;
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[entries.length - 1].isIntersecting;
        if (inView) {
          startInView();
          return;
        }

        element.autoplay = false;
        element.pause();
        if (element.currentTime !== 0) element.currentTime = 0;
        playRequest = undefined;
        hasStarted.current = false;
        setIsPlaying(false);
        setHasEnded(false);
      },
      { threshold: 0 },
    );

    observer.observe(element);
    element.addEventListener("canplay", startInView);
    document.addEventListener("visibilitychange", startInView);
    return () => {
      observer.disconnect();
      element.removeEventListener("canplay", startInView);
      document.removeEventListener("visibilitychange", startInView);
    };
  }, [showVideo]);

  function togglePlayback() {
    const element = videoRef.current;
    if (!element) return;

    hasStarted.current = true;
    element.autoplay = false;
    if (element.paused) {
      if (element.ended) element.currentTime = 0;
      element.play().catch(() => setIsPlaying(false));
    } else {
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

              {video && !videoFailed ? (
                <video
                  ref={videoRef}
                  src={video}
                  muted
                  playsInline
                  preload="metadata"
                  disablePictureInPicture
                  aria-hidden="true"
                  tabIndex={-1}
                  onError={() => setVideoFailed(true)}
                  onPlaying={(event) => {
                    if (event.currentTarget.paused) return;
                    hasStarted.current = true;
                    event.currentTarget.autoplay = false;
                    setHasEnded(false);
                    setIsPlaying(true);
                  }}
                  onPause={(event) => {
                    if (event.currentTarget.paused) setIsPlaying(false);
                  }}
                  onEnded={(event) => {
                    if (!event.currentTarget.ended) return;
                    setIsPlaying(false);
                    setHasEnded(true);
                  }}
                  className="
                    absolute
                    inset-0
                    h-full
                    w-full
                    object-cover
                  "
                />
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
              ) : (
                <p role="status" className="absolute inset-0 grid place-items-center text-sm text-muted">
                  The morning film is unavailable.
                </p>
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
                  aria-label={hasEnded ? "Replay film" : isPlaying ? "Pause film" : "Play film"}
                  className="
                    absolute
                    bottom-4
                    right-4
                    z-10
                    flex
                    h-10
                    min-w-10
                    gap-2
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-white/20
                    bg-black/40
                    text-white
                    backdrop-blur
                    px-3
                    text-xs
                    transition-colors
                    duration-300
                    hover:border-[var(--vs-accent)]
                    hover:text-[var(--vs-accent)]
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-[var(--vs-accent)]
                  "
                >
                  {hasEnded ? (
                    <><RotateCcw size={15} aria-hidden="true" />Replay</>
                  ) : isPlaying ? (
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
