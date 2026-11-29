import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { projects } from "@/data/portfolio";
import SectionLabel from "./SectionLabel";
import { GithubIcon, getStoreBrand } from "./icons/BrandIcons";
import LiveDemoButton from "./LiveDemoButton";
import ProjectTypeSwiper from "./ProjectTypeSwiper";
import ProjectCardReveal from "./ProjectCardReveal";

// Rotate through signature demo-grid card backgrounds for brand voltage
const cardAccentStyles = [
  { bg: "bg-sig-coral", text: "text-white", label: "Personal" },
  { bg: "bg-sig-forest", text: "text-white", label: "Professional" },
  { bg: "bg-sig-peach/30", text: "text-text", label: "Personal" },
  { bg: "bg-sig-mint/30", text: "text-text", label: "Professional" },
];

const projectGroups = [
  { label: "Office Projects", items: projects.filter((p) => !p.isPersonal) },
  {
    label: "Personal Projects",
    items: projects.filter((p) => p.isPersonal),
    labelClassName: "sm:text-right",
  },
];

// Secondary links sit above the full-card link, so they stay clickable
const POSTER_LINK_CLASS =
  "relative z-10 inline-flex items-center gap-1.5 font-sans text-[13px] font-medium text-white/70 transition-colors hover:text-white";

// Poster card: the banner bleeds into a dark panel tinted with the app's tone.
// The panel stays dark in both themes, so white text on it is intentional.
function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  const StoreIcon = project.storeUrl ? getStoreBrand(project.storeUrl).Icon : null;
  const meta = [project.isPersonal ? "Personal" : "Office", ...project.tech.slice(0, 3)].join(" · ");

  return (
    <article
      style={{ "--tone": project.tone ?? "#0a2e0e" } as CSSProperties}
      className="group relative isolate flex flex-col overflow-hidden rounded-[14px] bg-(--poster) shadow-[0_12px_32px_-18px_rgba(0,0,0,0.6)] transition duration-300 [--poster:color-mix(in_srgb,var(--tone)_28%,var(--surface-dark))] hover:-translate-y-1 hover:shadow-[0_24px_48px_-20px_rgba(0,0,0,0.7)]"
    >
      <div className="relative aspect-video w-full overflow-hidden">
        <Image
          src={project.image}
          alt={`Banner ${project.title}`}
          fill
          sizes="(min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
        />
      </div>

      {/* Fades the banner into the panel so the title can overlap it. It sits outside
          the banner's clipping box and runs a few px past its bottom edge: clipped
          at the same edge, the banner bled through as a hairline mid-hover. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 aspect-video">
        <div className="absolute inset-x-0 -bottom-1 h-3/5 bg-linear-to-b from-transparent via-(--poster)/85 via-60% to-(--poster) to-95%" />
      </div>

      {/* div instead of h3/p: the global h3/p rules would override color and size */}
      <div className="relative -mt-8 flex sm:-mt-14 flex-1 flex-col px-5 pb-5">
        {/* Reserves room for the meta line, a 2-line title and a 3-line description,
            so every card is the same height. The text sits at the bottom, next to
            "View project"; spare room collects above it, over the banner fade. */}
        <div className="flex min-h-[calc(16px+0.5rem+2*20px*1.3+0.5rem+3*14px*1.55)] flex-col justify-end">
          <div className="truncate font-mono text-[11px] leading-4 uppercase tracking-wider text-white/75">
            {meta}
          </div>
          <h3 className="mt-2 line-clamp-2 font-sans text-[20px] font-medium leading-[1.3] text-white! break-words">
            {project.title}
          </h3>
          <div className="mt-2 line-clamp-3 font-sans text-[14px] leading-[1.55] text-white/70 break-words">
            {project.description}
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between gap-4 pt-6">
          <span className="inline-flex items-center gap-1.5 font-sans text-[14px] font-medium text-white">
            View project
            <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
          </span>
          <div className="flex items-center gap-4">
            {project.storeUrl && StoreIcon && (
              <a href={project.storeUrl} target="_blank" rel="noopener noreferrer" className={POSTER_LINK_CLASS}>
                <StoreIcon size={14} /> Store
              </a>
            )}
            {project.demoUrl && (
              <LiveDemoButton demoUrl={project.demoUrl} className={POSTER_LINK_CLASS}>
                <ExternalLink size={14} /> Demo
              </LiveDemoButton>
            )}
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className={POSTER_LINK_CLASS}>
                <GithubIcon size={14} /> Code
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Covers the whole card so it opens the detail page; the outline is inset
          because the card clips its overflow */}
      <Link
        href={`/projects/${project.name}`}
        aria-label={`View project: ${project.title}`}
        className="absolute inset-0 z-1 rounded-[14px] focus-visible:outline-2 focus-visible:-outline-offset-3 focus-visible:outline-accent-2"
      />
    </article>
  );
}

export default function Projects() {
  return (
    // overflow-x-clip: right-column cards start 40px off to the side while revealing
    <section id="projects" className="mx-auto max-w-5xl overflow-x-clip px-6 py-24 border-t border-border">
      <SectionLabel index="02" name="projects" />
      <h2 className="mt-4 font-sans text-[32px] font-normal leading-[1.2] text-text">
        Main Projects
      </h2>
      <p className="mt-3 max-w-xl text-[14px] text-text-muted leading-relaxed">
        Some of my main projects that I have worked on.
      </p>

      <ProjectTypeSwiper labels={projectGroups.map((group) => group.label)}>
        {projectGroups.map((group, groupIndex) => (
          <div key={group.label} className="flex w-full shrink-0 snap-start flex-col gap-6 sm:w-auto">
            {/* Mobile shows the swiper tabs instead */}
            <h3
              className={`hidden font-mono text-[12px] uppercase tracking-wider text-text-muted sm:block ${group.labelClassName ?? ""}`}
            >
              {group.label}
            </h3>
            {group.items.map((project, row) => (
              <ProjectCardReveal
                key={project.id}
                side={groupIndex === 0 ? "left" : "right"}
                delay={row * 0.15}
              >
                <ProjectCard project={project} />
              </ProjectCardReveal>
            ))}
          </div>
        ))}
      </ProjectTypeSwiper>
    </section>
  );
}
