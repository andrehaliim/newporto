import { profile } from "@/data/portfolio";

// The one place that knows the public address of the site. Sitemap, robots,
// canonical links, Open Graph and JSON-LD all build absolute URLs from it.
// The apex domain redirects here, so this is the canonical host.
export const SITE_URL = "https://www.andrehaliim.com";

export const SITE_NAME = profile.name;

export const AUTHOR = {
  name: profile.name,
  url: SITE_URL,
  sameAs: [profile.socials.github, profile.socials.linkedin],
};

/** "/blog/x" → "https://www.andrehaliim.com/blog/x" */
export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}
