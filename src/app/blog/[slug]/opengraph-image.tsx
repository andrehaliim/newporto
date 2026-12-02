import { ImageResponse } from "next/og";
import { getAllPosts, getPost } from "@/lib/blog";
import { AUTHOR } from "@/lib/site";

// The preview card shown when a post is shared (WhatsApp, LinkedIn, X, ...).
// Generated once per post at build time. Colors are the light theme tokens
// from globals.css: canvas, text, text-muted, border and accent-pink.
export const alt = "Andre Haliim blog post";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  const title = post?.title ?? AUTHOR.name;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#ffffff",
          borderTop: "12px solid #aa2d00",
          color: "#181d26",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#aa2d00", letterSpacing: 2 }}>
          BLOG
        </div>
        <div style={{ display: "flex", fontSize: title.length > 80 ? 52 : 64, lineHeight: 1.2 }}>
          {title}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "2px solid #dddddd",
            paddingTop: 28,
            fontSize: 28,
            color: "#41454d",
          }}
        >
          <span>{AUTHOR.name}</span>
          <span>andrehaliim.com</span>
        </div>
      </div>
    ),
    size,
  );
}
