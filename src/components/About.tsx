"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import SectionLabel from "./SectionLabel";
import { profile, skills } from "@/data/portfolio";

const CATEGORY_LABELS: Record<keyof typeof skills, string> = {
  languages: "languages",
  mobile: "mobile",
  webBackend: "web_backend",
  storage: "storage",
  testing: "testing_ci",
  tools: "tools",
  aiTools: "ai_tools",
};

// How many paragraphs show before "Read more"
const VISIBLE_PARAGRAPHS = 2;

// `!` is needed on <p>: the bare `p` rule in globals.css is unlayered, so it
// outranks normal Tailwind utilities for size and line-height.
const PARAGRAPH_CLASS = "text-[16px]! leading-[1.65]!";

export default function About() {
  const [expanded, setExpanded] = useState(false);

  const paragraphs = Object.values(profile.description);
  const intro = paragraphs.slice(0, VISIBLE_PARAGRAPHS);
  const rest = paragraphs.slice(VISIBLE_PARAGRAPHS);

  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-24 border-t border-border">
      <div className="grid gap-10 md:grid-cols-5 md:gap-12">
        <div className="md:col-span-2">
          <SectionLabel index="01" name="about" />
          <h2 className="mt-4 font-sans text-[32px] font-normal leading-[1.2] text-text">
            About Me
          </h2>
          <motion.blockquote
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4 }}
            className="mt-8 border-l-2 border-accent-pink pl-5 font-sans text-[20px] leading-[1.35] text-text md:text-[24px]"
          >
            {profile.aboutHighlight}
          </motion.blockquote>
        </div>

        <div className="md:col-span-3">
          <div className="space-y-4">
            {intro.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className={PARAGRAPH_CLASS}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          {/* Collapsed with grid rows rather than unmounted, so the text stays
              in the page for search engines and the height can animate. */}
          <div
            id="about-more"
            aria-hidden={!expanded}
            className={`grid transition-all duration-500 ease-in-out ${
              expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <div className="space-y-4 pt-4">
                {rest.map((paragraph, index) => (
                  <p key={index} className={PARAGRAPH_CLASS}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setExpanded((open) => !open)}
            aria-expanded={expanded}
            aria-controls="about-more"
            className="mt-4 inline-flex cursor-pointer items-center gap-1.5 font-sans text-[15px] font-medium text-accent-2 hover:underline"
          >
            {expanded ? "Show less" : "Read more"}
            <ChevronDown
              size={16}
              className={`transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
            />
          </button>

          <motion.dl
            aria-label="Tech stack"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4 }}
            className="mt-10"
          >
            {(Object.keys(skills) as (keyof typeof skills)[]).map((category) => (
              <div
                key={category}
                className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-border py-3"
              >
                <dt className="pt-0.5 font-mono text-xs text-text-muted">
                  {CATEGORY_LABELS[category]}
                </dt>
                <dd className="font-sans text-[15px] leading-[1.5] text-text">
                  {skills[category].join(", ")}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  );
}
