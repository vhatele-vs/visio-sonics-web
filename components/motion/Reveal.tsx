"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

type RevealTag = "div" | "span" | "p" | "h2" | "h3";

interface RevealProps {
  as?: RevealTag;
  children: ReactNode;
  className?: string;
  id?: string;
  "aria-hidden"?: true;
  /** Seconds to wait before the transition starts. */
  delay?: number;
  /** Transition length in seconds. */
  duration?: number;
  /** Horizontal start offset in px. */
  x?: number;
  /** Vertical start offset in px. */
  y?: number;
  /** Starting horizontal scale (1 = none). Pair with an `origin-*` class. */
  scaleX?: number;
  /** Share of the element (0 to 1) that must be visible before it reveals. */
  amount?: number;
  /** IntersectionObserver rootMargin, for example "-100px". */
  margin?: string;
}

const THRESHOLDS = Array.from({ length: 21 }, (_, index) => index / 20);

/**
 * Scroll reveal: fades and slides content in once, the first time enough of it
 * is visible. It replaces per-element Framer Motion so most sections can stay
 * server components and the animation library is not shipped to the browser.
 *
 * The transition lives in CSS (.vs-reveal in globals.css); this component only
 * flips a data attribute, so there is no re-render. Content stays visible when
 * scripting is off or reduced motion is requested.
 */
export function Reveal({
  as = "div",
  children,
  className,
  id,
  "aria-hidden": ariaHidden,
  delay = 0,
  duration = 0.8,
  x = 0,
  y = 0,
  scaleX = 1,
  amount = 0.35,
  margin,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Keep server-rendered content visible until the client observer is ready.
    element.setAttribute("data-ready", "");

    if (typeof IntersectionObserver === "undefined") {
      element.setAttribute("data-in", "");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;

        // An element taller than the viewport can never reach `amount` of itself,
        // so also reveal once it fills most of the screen.
        const viewportHeight = entry.rootBounds?.height ?? window.innerHeight;
        const fillsViewport = entry.intersectionRect.height >= viewportHeight * 0.6;

        if (entry.intersectionRatio >= amount || fillsViewport) {
          element.setAttribute("data-in", "");
          observer.disconnect();
        }
      },
      { threshold: THRESHOLDS, rootMargin: margin },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [amount, margin]);

  const style = {
    "--vs-x": `${x}px`,
    "--vs-y": `${y}px`,
    "--vs-sx": scaleX,
    "--vs-dur": `${duration}s`,
    "--vs-delay": `${delay}s`,
  } as CSSProperties;

  const Tag: ElementType = as;

  return (
    <Tag
      ref={ref}
      id={id}
      style={style}
      aria-hidden={ariaHidden}
      className={["vs-reveal", className].filter(Boolean).join(" ")}
    >
      {children}
    </Tag>
  );
}
