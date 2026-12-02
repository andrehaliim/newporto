import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatPostDate, type PostMeta } from "@/lib/blog";

export default function PostCard({ post }: { post: PostMeta }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex h-full flex-col rounded-[10px] border border-border bg-canvas p-5 transition-colors hover:border-border-strong hover:bg-surface-soft"
    >
      <p className="font-mono text-[12px] text-text-muted">
        {formatPostDate(post.date)}
      </p>
      <h3 className="mt-3 font-sans text-[18px] font-medium leading-[1.4] text-text">
        {post.title}
      </h3>
      <p className="mt-2 line-clamp-3 text-[14px] leading-[1.6] text-text-muted">
        {post.description}
      </p>
      <span className="mt-auto inline-flex items-center gap-1 pt-4 font-sans text-[14px] font-medium text-text">
        Read post
        <ArrowUpRight
          size={15}
          className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </span>
    </Link>
  );
}
