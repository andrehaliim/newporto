"use client";

import { motion } from "framer-motion";
import { earlierExperience, experience } from "@/data/portfolio";
import SectionLabel from "./SectionLabel";

// Same fade-and-rise entry as the About section
const ENTRY = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
} as const;

// Renders **phrase** markers as bold ink text; everything else stays plain.
// Splitting on a capture group puts the marked phrases at the odd indexes.
function MarkedText({ text }: { text: string }) {
  return text.split(/\*\*(.+?)\*\*/).map((part, index) =>
    index % 2 === 1 ? (
      <strong key={index} className="font-medium text-text">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-6 py-24 border-t border-border">
      <SectionLabel index="03" name="experience" />
      <h2 className="mt-4 font-sans text-[32px] font-normal leading-[1.2] text-text">
        Professional Experience
      </h2>

      <div className="mt-10 border-l border-border pl-6">
        {experience.map((exp, index) => (
          <motion.div
            key={exp.id}
            {...ENTRY}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className="relative mb-10 last:mb-0"
          >
            {/* Timeline dot, centered on the 1px line (24px padding + half the line)
                and on the period label's first line (13px text, ~16px line box) */}
            <span className="absolute -left-[24.5px] top-2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-accent bg-canvas" />
            <p className="font-mono text-[13px] text-text-muted">{exp.period}</p>
            <h3 className="mt-1 font-sans text-[20px] font-medium leading-[1.5] text-text">
              <span className="text-accent-pink">{exp.role}</span>{" "}
              <span className="text-text-muted font-normal">· {exp.company}</span>
            </h3>
            <ul className="mt-3 max-w-2xl space-y-2 list-disc pl-5">
              {exp.description.map((point, index) => (
                <li key={index} className="text-[14px] leading-relaxed text-text-muted marker:text-accent">
                  <MarkedText text={point} />
                </li>
              ))}
            </ul>
          </motion.div>
        ))}

        {earlierExperience.length > 0 && (
          <motion.div
            {...ENTRY}
            transition={{ duration: 0.4, delay: experience.length * 0.08 }}
            className="relative"
          >
            {/* Smaller, muted dot marks these as secondary to the main roles */}
            <span className="absolute -left-[24.5px] top-2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-border-strong bg-canvas" />
            <p className="font-mono text-[13px] text-text-muted">Earlier</p>
            <ul className="mt-2 max-w-2xl space-y-1">
              {earlierExperience.map((item) => (
                <li key={item.id} className="text-[14px] leading-relaxed text-text-muted">
                  <span className="font-medium text-accent-pink">{item.role}</span>, {item.detail} · {item.company} ({item.year})
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </div>
    </section>
  );
}
