import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllPosts } from "@/lib/blog";
import { BLOG_INDEX_ENABLED } from "@/lib/blog-config";
import PostCard from "./blog/PostCard";
import ProjectCardReveal from "./ProjectCardReveal";
import SectionLabel from "./SectionLabel";

const LATEST_COUNT = 3;

// Entry animation: label then heading rise, then cards slide in from the side of
// the column they sit in on the 3-column desktop grid (left, middle, right).
const CARD_SIDES = ["left", "up", "right"] as const;
const HEADING_DELAY = 0.08;
const CARD_BASE_DELAY = 0.16;
const CARD_STAGGER = 0.12;

export default function Blog() {
  const posts = getAllPosts().slice(0, LATEST_COUNT);
  if (posts.length === 0) return null;

  return (
    <section id="blog" className="mx-auto max-w-5xl px-6 py-24 border-t border-border">
      <ProjectCardReveal side="up">
        <SectionLabel index="04" name="blog" />
      </ProjectCardReveal>
      <ProjectCardReveal side="up" delay={HEADING_DELAY}>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-sans text-[32px] font-normal leading-[1.2] text-text">Blog</h2>
          {BLOG_INDEX_ENABLED && (
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-[12px] border border-border bg-canvas px-5 py-3 font-sans text-[16px] font-medium text-text transition hover:bg-surface-soft"
            >
              All posts <ArrowRight size={15} />
            </Link>
          )}
        </div>
      </ProjectCardReveal>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post, index) => (
          <ProjectCardReveal
            key={post.slug}
            side={CARD_SIDES[index % CARD_SIDES.length]}
            delay={CARD_BASE_DELAY + index * CARD_STAGGER}
          >
            <PostCard post={post} />
          </ProjectCardReveal>
        ))}
      </div>
    </section>
  );
}
