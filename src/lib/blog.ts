import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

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
  tags: string[];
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

// Matches the exact letter case of every path segment. Windows ignores case,
// but the Linux host does not, so "Post.png" vs "post.png" would 404 there.
function existsWithExactCase(relativePath: string): boolean {
  const segments = relativePath.split("/").filter(Boolean);
  return segments.every((segment, i) => {
    const parent = path.join(PUBLIC_DIR, ...segments.slice(0, i));
    return fs.existsSync(parent) && fs.readdirSync(parent).includes(segment);
  });
}

function checkImages(content: string, file: string) {
  // ![alt](/blog/...) with an optional "title"
  const imagePaths = content.matchAll(/!\[[^\]]*\]\((\/blog\/[^)\s]+)(?:\s+"[^"]*")?\)/g);
  for (const [, src] of imagePaths) {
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

  const date = requireString(data, "date", file);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error(`Blog post ${file}: date "${date}" must be YYYY-MM-DD`);
  }

  checkImages(content, file);

  const tags = Array.isArray(data.tags) ? data.tags.map(String) : [];

  return {
    slug,
    title: requireString(data, "title", file),
    description: requireString(data, "description", file),
    date,
    tags,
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

/** "2026-12-01" → "Dec 1, 2026". UTC so the day never shifts with the timezone. */
export function formatPostDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}
