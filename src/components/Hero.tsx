import { ArrowDown, Download } from "lucide-react";
import { heroHighlights, profile } from "@/data/portfolio";
import { CountUp, HeroIntroMarker } from "./HeroIntro";

// `hero-in`, `hero-photo` and `hero-pulse` are the intro animation classes
// from globals.css; `--i` sets each block's turn in the sequence.
export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto flex max-w-5xl flex-col gap-12 px-6 py-16 md:min-h-164 md:flex-row md:items-stretch md:py-24"
    >
      <HeroIntroMarker />

      {/* Centered against the photo, whose full height sets the hero's height */}
      <div className="flex flex-1 flex-col justify-center">
        <div className="hero-in [--i:0] inline-flex items-center gap-2 self-start rounded-[6px] border border-border bg-surface-soft px-3 py-1.5 font-mono text-xs text-text-body">
          <span className="hero-pulse h-1.5 w-1.5 rounded-full bg-success" />
          {profile.status} · {profile.location}
        </div>

        {/* On phones the photo stands beside the headline on a hairline; from
            md up this is a plain block and the photo is the column at the end. */}
        <div className="mt-3 flex items-end gap-2 border-b border-border md:mt-5 md:block md:border-0">
          {/* The clamp keeps "Engineer." inside the narrow column on small phones */}
          <h1 className="hero-in [--i:1] min-w-0 flex-1 pb-5 font-sans text-[clamp(1.625rem,8.4vw,2.125rem)] font-normal leading-[1.15] tracking-tight text-text md:pb-0 md:text-[48px]">
            Hello, I'm {profile.name.split(" ")[0]}.{" "}
            <span className="text-accent-pink font-medium">{profile.role}.</span>
          </h1>
          {/* Same photo as desktop, cropped mid-thigh so it isn't a full screen
              tall. Half the row wide and nudged into the page gutter, so it
              reads as a figure standing next to the headline, not a thumbnail. */}
          <img
            src={profile.photo}
            alt={profile.name}
            className="hero-photo -mr-2 aspect-[3/4] w-1/2 shrink-0 object-cover object-top md:hidden"
          />
        </div>
        {/* `!` is needed: the bare `p` rule in globals.css is unlayered, so it
            outranks normal Tailwind utilities for size and line-height. */}
        <p className="hero-in [--i:2] mt-4 max-w-xl text-[18px]! leading-[1.4]!">
          {profile.tagline}
        </p>

        {/* Tighter gap and padding below sm keep both buttons on one row at 360px */}
        <div className="hero-in [--i:3] mt-8 flex flex-wrap gap-3 sm:gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-[12px] bg-accent px-5 py-3.5 font-sans text-[16px] font-medium text-on-accent transition hover:bg-accent/90 sm:px-6"
          >
            See Projects <ArrowDown size={16} />
          </a>
          {/* The navbar's Resume button watches this id and shows once it scrolls away */}
          <a
            id="hero-resume"
            href={profile.cvURL}
            target="_blank"
            rel="noopener noreferrer"
            // text-canvas: white on the deep coral in light mode, near-black on the brighter coral in dark mode
            className="inline-flex items-center gap-2 rounded-[12px] bg-accent-pink px-5 py-3.5 font-sans text-[16px] font-medium text-canvas transition hover:bg-accent-pink/90 sm:px-6"
          >
            Resume <Download size={16} />
          </a>
        </div>

        <ul className="hero-in [--i:4] mt-10 grid grid-cols-3 gap-3 border-t border-border pt-6 sm:gap-8">
          {heroHighlights.map((item) => (
            <li key={item.value}>
              {/* 18px on phones so each value stays on one line in its column */}
              <span className="block font-sans text-[18px] leading-[1.3] text-text sm:text-[20px]">
                <CountUp value={item.value} />
              </span>
              <span className="mt-1 block text-[14px] leading-[1.35] text-text-muted">
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="hero-photo hidden shrink-0 md:block md:w-75 md:-my-24">
        <div className="h-full w-full overflow-hidden rounded-[12px]">
          <img
            src={profile.photo}
            alt={profile.name}
            className="h-full w-full object-cover object-[100%_top]"
          />
        </div>
      </div>
    </section>
  );
}
