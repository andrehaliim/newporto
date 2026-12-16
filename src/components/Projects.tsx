import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { miniProjects, projectCategories, projects } from "@/data/portfolio";
import SectionLabel from "./SectionLabel";
import { GithubIcon, getStoreBrand } from "./icons/BrandIcons";
import LiveDemoButton from "./LiveDemoButton";
import ProjectCardReveal from "./ProjectCardReveal";

// Rotate through signature demo-grid card backgrounds for brand voltage
const cardAccentStyles = [
  { bg: "bg-sig-coral", text: "text-white", label: "Personal" },
  { bg: "bg-sig-forest", text: "text-white", label: "Professional" },
  { bg: "bg-sig-peach/30", text: "text-text", label: "Personal" },
  { bg: "bg-sig-mint/30", text: "text-text", label: "Professional" },
];

const projectGroups = projectCategories
  .map((category) => ({
    ...category,
    items: projects.filter((project) => project.category === category.id),
    minis: miniProjects.filter((project) => project.category === category.id),
  }))
  .filter((group) => group.items.length + group.minis.length > 0);

// Below lg each section is a shelf that scrolls sideways, bleeding to the screen
// edges so the next card peeks in. The vertical padding keeps the card shadow, the
// hover lift and the reveal offset inside the scroller. From lg it is a plain grid.
const SHELF_CLASS =
  "-mx-6 mt-4 flex snap-x scroll-px-6 gap-4 overflow-x-auto px-6 pt-1 pb-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden *:w-[300px] *:shrink-0 *:snap-start sm:*:w-[360px] lg:mx-0 lg:grid lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0 lg:*:w-auto";

// Secondary links sit above the full-card link, so they stay clickable
const POSTER_LINK_CLASS =
  "relative z-10 inline-flex items-center gap-1.5 font-sans text-[13px] font-medium text-white/70 transition-colors hover:text-white";

// Poster card: the banner bleeds into a dark panel tinted with the app's tone.
// The panel stays dark in both themes, so white text on it is intentional.
// `wide` puts the banner beside the text from lg, for a card that has its row alone.
function ProjectCard({ project, wide = false }: { project: (typeof projects)[number]; wide?: boolean }) {
  const StoreIcon = project.storeUrl ? getStoreBrand(project.storeUrl).Icon : null;
  const meta = project.tech.slice(0, 3).join(" · ");

  return (
    <article
      style={{ "--tone": project.tone ?? "#0a2e0e" } as CSSProperties}
      className={`group relative isolate flex h-full flex-col overflow-hidden rounded-[14px] bg-(--poster) shadow-[0_12px_32px_-18px_rgba(0,0,0,0.6)] transition duration-300 [--poster:color-mix(in_srgb,var(--tone)_28%,var(--surface-dark))] hover:-translate-y-1 hover:shadow-[0_24px_48px_-20px_rgba(0,0,0,0.7)] ${wide ? "lg:flex-row" : ""}`}
    >
      <div className={`relative aspect-video w-full overflow-hidden ${wide ? "lg:w-1/2 lg:shrink-0" : ""}`}>
        <Image
          src={project.image}
          alt={`Banner ${project.title}`}
          fill
          sizes="(min-width: 1024px) 480px, 360px"
          className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
        />
      </div>

      {/* Fades the banner into the panel so the title can overlap it. It sits outside
          the banner's clipping box and runs a few px past its bottom edge: clipped
          at the same edge, the banner bled through as a hairline mid-hover. */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 aspect-video ${wide ? "lg:right-auto lg:w-1/2" : ""}`}
      >
        <div
          className={`absolute inset-x-0 -bottom-1 h-3/5 bg-linear-to-b from-transparent via-(--poster)/85 via-60% to-(--poster) to-95% ${
            wide ? "lg:inset-y-0 lg:-right-1 lg:left-auto lg:h-auto lg:w-1/2 lg:bg-linear-to-r" : ""
          }`}
        />
      </div>

      {/* div instead of p: the global p rule would override color and size */}
      <div
        className={`relative -mt-8 flex sm:-mt-14 flex-1 flex-col px-5 pb-5 ${wide ? "lg:mt-0 lg:justify-center lg:py-5" : ""}`}
      >
        <div className="truncate font-mono text-[11px] leading-4 uppercase tracking-wider text-white/75">
          {meta}
        </div>
        <h4 className="mt-2 line-clamp-2 font-sans text-[20px] font-medium leading-[1.3] text-white break-words">
          {project.title}
        </h4>
        <div className="mt-2 line-clamp-3 font-sans text-[14px] leading-[1.55] text-white/70 break-words">
          {project.description}
        </div>

        {/* Cards in a row stretch to the same height; mt-auto keeps this line at the bottom */}
        <div className={`mt-auto flex items-center justify-between gap-4 pt-6 ${wide ? "lg:mt-0" : ""}`}>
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

// Compact card for a small tool: the whole card opens its GitHub repository
function MiniProjectCard({ project }: { project: (typeof miniProjects)[number] }) {
  return (
    <a
      href={project.repoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex overflow-hidden rounded-[14px] border border-border bg-surface-soft transition-colors hover:border-border-strong"
    >
      <div
        style={{ backgroundColor: project.tone }}
        className="flex w-[104px] shrink-0 items-center justify-center p-3.5 sm:w-32"
      >
        <Image
          src={project.image.src}
          alt={`Screenshot of ${project.title}`}
          width={project.image.width}
          height={project.image.height}
          className="h-auto max-h-[140px] w-auto max-w-full rounded-[5px] shadow-[0_6px_16px_-6px_rgba(0,0,0,0.6)]"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-4">
        <div className="truncate font-mono text-[11px] leading-4 uppercase tracking-wider text-text-muted">
          {project.tech.join(" · ")}
        </div>
        <h4 className="mt-1 font-sans text-[16px] font-medium leading-[1.35] text-text break-words">
          {project.title}
        </h4>
        <p className="mt-1 text-[14px] leading-[1.5] text-text-body break-words">{project.description}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-2.5 font-sans text-[13px] font-medium text-text">
          View on GitHub
          <ArrowUpRight
            size={14}
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </a>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-24 border-t border-border">
      <SectionLabel index="02" name="projects" />
      <h2 className="mt-4 font-sans text-[32px] font-normal leading-[1.2] text-text">
        Main Projects
      </h2>
      <p className="mt-3 max-w-xl text-[14px] text-text-muted leading-relaxed">
        Some of my main projects that I have worked on.
      </p>

      {projectGroups.map((group) => {
        // The compact cards stack in one column, next to the poster cards
        const columns = group.items.length + (group.minis.length > 0 ? 1 : 0);

        return (
          <div key={group.id} className="mt-10 lg:mt-14">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h3 className="font-sans text-[22px] font-medium leading-[1.3] text-text">{group.title}</h3>
                <p className="mt-0.5 text-[14px] leading-[1.5] text-text-muted">{group.description}</p>
              </div>
              <span className="hidden font-mono text-[12px] text-text-muted lg:block">
                {group.items.length + group.minis.length}
              </span>
            </div>

            <div
              className={`${SHELF_CLASS} ${
                columns === 1 ? "" : columns === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3"
              }`}
            >
              {group.items.map((project, index) => (
                <ProjectCardReveal key={project.id} side="up" delay={index * 0.1}>
                  <ProjectCard project={project} wide={columns === 1} />
                </ProjectCardReveal>
              ))}
              {group.minis.length > 0 && (
                <ProjectCardReveal side="up" delay={group.items.length * 0.1}>
                  <div className="grid h-full auto-rows-fr gap-4 lg:gap-6">
                    {group.minis.map((project) => (
                      <MiniProjectCard key={project.name} project={project} />
                    ))}
                  </div>
                </ProjectCardReveal>
              )}
            </div>
          </div>
        );
      })}
    </section>
  );
}
