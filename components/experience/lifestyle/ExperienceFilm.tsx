"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";

/**
 * The lifestyle film: plays once when scrolled into view, rewinds when it leaves,
 * and offers a play/pause/replay control. This is the only part of the lifestyle
 * section that needs the browser, so the surrounding layout stays on the server.
 */
export default function ExperienceFilm({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasStarted = useRef(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);

  useEffect(() => {
    const element = videoRef.current;
    if (videoFailed || !element) return;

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
  }, [videoFailed]);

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

  if (videoFailed) {
    return (
      <p role="status" className="absolute inset-0 grid place-items-center text-sm text-muted">
        The morning film is unavailable.
      </p>
    );
  }

  return (
    <>
      <video
        ref={videoRef}
        src={src}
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
        className="absolute inset-0 h-full w-full object-cover"
      />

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
          hover:border-(--vs-accent)
          hover:text-(--vs-accent)
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-(--vs-accent)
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
    </>
  );
}
