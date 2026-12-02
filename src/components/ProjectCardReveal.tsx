"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";

interface ProjectCardRevealProps {
  /** Which column the card sits in; it slides in from that side on sm+.
   *  "up" rises from below at every width, for middle columns and headings. */
  side: "left" | "right" | "up";
  /** Seconds to wait, so cards in the same row land together */
  delay?: number;
  children: React.ReactNode;
}

// Hidden start positions. Phones get a fade-up instead of a side slide: there the
// columns are swipe panels, and a sideways offset would stretch the scroller.
const HIDDEN = {
  left: "motion-safe:opacity-0 motion-safe:translate-y-6 motion-safe:sm:translate-y-0 motion-safe:sm:-translate-x-10",
  right: "motion-safe:opacity-0 motion-safe:translate-y-6 motion-safe:sm:translate-y-0 motion-safe:sm:translate-x-10",
  up: "motion-safe:opacity-0 motion-safe:translate-y-6",
};

// Plays once when the card scrolls into view. CSS transitions rather than
// motion.div, so the direction can change per breakpoint with Tailwind classes.
export default function ProjectCardReveal({ side, delay = 0, children }: ProjectCardRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}s` }}
      className={`motion-safe:transition-[opacity,translate] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
        inView ? "" : HIDDEN[side]
      }`}
    >
      {children}
    </div>
  );
}
