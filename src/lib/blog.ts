import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import sharp from "sharp";

// Posts are Markdown files in content/blog/<slug>.md, with their images in
// public/blog/<slug>/. They are read at build time only.
const POSTS_DIR = path.join(process.cwd(), "content", "blog");
const PUBLIC_DIR = path.join(process.cwd(), "public");

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  /** YYYY-MM-DD */
  date: string;
  /** YYYY-MM-DD, last meaningful edit; same as date when never edited */
  updated: string;
  tags: string[];
  /** Shorter title for search results and the browser tab; falls back to title */
  seoTitle: string;
  /** ~155-character summary for search results; falls back to description */
  seoDescription: string;
};

export type Post = PostMeta & { content: string };

function requireString(data: Record<string, unknown>, field: string, file: string): string {
  const value = data[field];
  // gray-matter turns an unquoted YYYY-MM-DD into a Date
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`Blog post ${file}: missing ${field}`);
  }
  return value.trim();
}

function optionalString(data: Record<string, unknown>, field: string, file: string): string | undefined {
  if (data[field] === undefined) return undefined;
  return requireString(data, field, file);
}

function requireDate(value: string, field: string, file: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new Error(`Blog post ${file}: ${field} "${value}" must be YYYY-MM-DD`);
  }
  return value;
}

// Matches the exact letter case of every path segment. Windows ignores case,
// but the Linux host does not, so "Post.png" vs "post.png" would 404 there.
function existsWithExactCase(relativePath: string): boolean {
  const segments = relativePath.split("/").filter(Boolean);
  return segments.every((segment, i) => {
    const parent = path.join(PUBLIC_DIR, ...segments.slice(0, i));
    return fs.existsSync(parent) && fs.readdirSync(parent).includes(segment);
  });
}

// ![alt](/blog/...) with an optional "title"
function imageSources(content: string): string[] {
  const matches = content.matchAll(/!\[[^\]]*\]\((\/blog\/[^)\s]+)(?:\s+"[^"]*")?\)/g);
  return [...matches].map(([, src]) => src);
}

function checkImages(content: string, file: string) {
  for (const src of imageSources(content)) {
    let decoded: string;
    try {
      decoded = decodeURI(src);
    } catch {
      throw new Error(`Blog post ${file}: image not found: ${src}`);
    }
    if (!existsWithExactCase(decoded)) {
      throw new Error(`Blog post ${file}: image not found: ${src}`);
    }
  }
}

function readPost(file: string): Post {
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
  const { data, content } = matter(raw);

  const slug = requireString(data, "slug", file);
  if (`${slug}.md` !== file) {
    throw new Error(`Blog post ${file}: slug "${slug}" must match filename`);
  }

  const date = requireDate(requireString(data, "date", file), "date", file);
  const updatedRaw = optionalString(data, "updated", file);
  const updated = updatedRaw ? requireDate(updatedRaw, "updated", file) : date;

  checkImages(content, file);

  const tags = Array.isArray(data.tags) ? data.tags.map(String) : [];

  const title = requireString(data, "title", file);
  const description = requireString(data, "description", file);

  return {
    slug,
    title,
    description,
    date,
    updated,
    tags,
    seoTitle: optionalString(data, "seoTitle", file) ?? title,
    seoDescription: optionalString(data, "seoDescription", file) ?? description,
    content,
  };
}

function readAllPosts(): Post[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".md"))
    .map(readPost)
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** All posts, newest first, without their content. */
export function getAllPosts(): PostMeta[] {
  return readAllPosts().map(({ content: _content, ...meta }) => meta);
}

export function getPost(slug: string): Post | undefined {
  return readAllPosts().find((post) => post.slug === slug);
}

export type ImageSize = { width: number; height: number };

/**
 * Pixel size of every local image in a post, keyed by its Markdown src, so the
 * <img> tags can reserve their space and the page does not jump while they load.
 */
export async function getImageSizes(content: string): Promise<Record<string, ImageSize>> {
  const entries = await Promise.all(
    imageSources(content).map(async (src) => {
      const { width, height } = await sharp(path.join(PUBLIC_DIR, decodeURI(src))).metadata();
      return width && height ? ([src, { width, height }] as const) : undefined;
    }),
  );
  return Object.fromEntries(entries.filter((entry) => entry !== undefined));
}

/**
 * "2026-12-01" → "2026-12-01T00:00:00+07:00". Structured data (JSON-LD, Open
 * Graph) wants a full datetime with a timezone; posts only store the day, so
 * it is midnight in WIB, where they are written.
 */
export function toIsoDateTime(date: string): string {
  return `${date}T00:00:00+07:00`;
}

/** "2026-12-01" → "Dec 1, 2026". UTC so the day never shifts with the timezone. */
export function formatPostDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}
