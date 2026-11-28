import { ArrowDown, Download } from "lucide-react";
import { profile } from "@/data/portfolio";

export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto flex max-w-5xl flex-col-reverse gap-12 px-6 py-24 md:min-h-164 md:flex-row md:items-stretch"
    >
      {/* Centered against the photo, whose full height sets the hero's height */}
      <div className="flex flex-1 flex-col justify-center">
        <h1 className="font-sans text-[40px] font-normal leading-[1.2] tracking-tight text-text">
          Hello, I'm {profile.name.split(" ")[0]}.{" "}
          <span className="text-accent-pink font-medium">{profile.role}.</span>
        </h1>
        <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-text-muted">
          {profile.tagline}
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-[12px] bg-accent px-6 py-3.5 font-sans text-[16px] font-medium text-on-accent transition hover:bg-accent/90"
          >
            See Projects <ArrowDown size={16} />
          </a>
          <a
            href={profile.cvURL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-[12px] border border-border bg-canvas px-6 py-3.5 font-sans text-[16px] font-medium text-text transition hover:bg-surface-soft"
          >
            Resume <Download size={16} />
          </a>
        </div>
      </div>

      <div className="w-full shrink-0 md:w-75 md:-my-24">
        <div className="h-full w-full overflow-hidden rounded-[12px]">
          <picture className="block h-full w-full">
            <source
              media="(max-width: 767px)"
              srcSet={profile.photo2}
            />

            <img
              src={profile.photo}
              alt={profile.name}
              className="h-full w-full object-cover object-[100%_top]"
            />
          </picture>
        </div>
      </div>
    </section>
  );
}
