"use client";

import { useEffect, useRef } from "react";

// The intro itself is CSS (see "Hero intro" in globals.css). This file holds
// the two parts that need JavaScript: remembering that it played, and the
// numbers that count up.

const INTRO_KEY = "hero-intro";
// A little longer than the whole CSS intro
const INTRO_MS = 2000;
// Counting starts once the highlights row has begun to slide in
const COUNT_START_MS = 650;
const COUNT_STEP_MS = 110;

/** Records that the intro has played, so it runs once per visit. */
export function HeroIntroMarker() {
  useEffect(() => {
    const root = document.documentElement;
    if (root.getAttribute("data-intro") === "done") return;

    try {
      // Read by the inline script in layout.tsx on the next page load
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      // Storage is blocked (e.g. private mode): the intro simply plays again
      // on the next load.
    }

    // Deliberately not cleared on unmount: leaving the page mid-intro should
    // still mark it as played, so coming back doesn't replay it.
    window.setTimeout(() => root.setAttribute("data-intro", "done"), INTRO_MS);
  }, []);

  return null;
}

/**
 * Renders `value` as is, and counts its leading number up from 0 while the
 * intro is playing ("5+ years" goes 0+, 1+ ... 5+). Text without a leading
 * number is left alone.
 */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const match = /^(\d+)(.*)$/.exec(value);
    if (!el || !match) return;

    const target = Number(match[1]);
    const suffix = match[2];

    // Follow the row's own intro animation. There is none when the intro
    // already played or the visitor prefers reduced motion.
    const intro = el
      .closest(".hero-in")
      ?.getAnimations()
      .find((a) => a instanceof CSSAnimation && a.animationName === "hero-in");
    if (!intro) return;

    // Hydrated late: the final number is already visible, so resetting it to
    // 0 now would look like a glitch.
    const elapsed = Number(intro.currentTime ?? 0);
    if (elapsed > COUNT_START_MS) return;

    let current = 0;
    let timer: number;
    const step = () => {
      current += 1;
      el.textContent = `${current}${suffix}`;
      if (current < target) timer = window.setTimeout(step, COUNT_STEP_MS);
    };

    el.textContent = `0${suffix}`;
    timer = window.setTimeout(step, COUNT_START_MS - elapsed);

    return () => {
      window.clearTimeout(timer);
      el.textContent = value;
    };
  }, [value]);

  return <span ref={ref}>{value}</span>;
}
