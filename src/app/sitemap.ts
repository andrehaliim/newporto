import type { MetadataRoute } from "next";
import { projects } from "@/data/portfolio";
import { getAllPosts } from "@/lib/blog";
import { BLOG_INDEX_ENABLED } from "@/lib/blog-config";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();

  // Only privacy pages served by this site; external ones (GitHub) are skipped.
  const privacyPages = projects
    .map((project) => project.privacyUrl)
    .filter((url): url is string => typeof url === "string" && url.startsWith("/"));

  return [
    { url: absoluteUrl("/"), changeFrequency: "monthly", priority: 1 },
    ...(BLOG_INDEX_ENABLED
      ? [{ url: absoluteUrl("/blog"), changeFrequency: "weekly" as const, priority: 0.7 }]
      : []),
    ...posts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: post.updated,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...projects.map((project) => ({
      url: absoluteUrl(`/projects/${project.name}`),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...privacyPages.map((url) => ({
      url: absoluteUrl(url),
      changeFrequency: "yearly" as const,
      priority: 0.2,
    })),
  ];
}
