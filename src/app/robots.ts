import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

// Every crawler, AI crawlers included, may read the site. Only the API routes
// (the contact form endpoint) are off limits.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
