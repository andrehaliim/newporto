"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";

interface RevealHeadingProps {
  /** Holds the reveal back until the page is ready, e.g. until the hero intro has played */
  ready?: boolean;
  children: React.ReactNode;
}

const EASE = "motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]";

// Mono section heading whose short coral underline draws in once it scrolls into view.
// CSS transitions with motion-safe classes, like ProjectCardReveal, so reduced motion shows it as is.
export default function RevealHeading({ ready = true, children }: RevealHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  const shown = inView && ready;

  return (
    <h3 ref={ref} className="font-mono text-xs uppercase tracking-wider text-text-muted">
      <span
        className={`block motion-safe:transition-opacity motion-safe:duration-500 ${EASE} ${
          shown ? "" : "motion-safe:opacity-0"
        }`}
      >
        {children}
      </span>
      <span
        aria-hidden="true"
        className={`mt-1.5 block h-[2px] w-5 origin-left bg-sig-coral motion-safe:transition-[scale] motion-safe:delay-100 motion-safe:duration-700 ${EASE} ${
          shown ? "" : "motion-safe:scale-x-0"
        }`}
      />
    </h3>
  );
}
