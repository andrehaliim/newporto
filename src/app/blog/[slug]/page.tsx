import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MarkdownContent from "@/components/blog/MarkdownContent";
import { formatPostDate, getAllPosts, getPost } from "@/lib/blog";
import { BLOG_HREF } from "@/lib/blog-config";

// Only the posts that exist at build time; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  return {
    title: `${post.title} — Andre Haliim`,
    description: post.description,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      tags: post.tags,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <article lang="id" className="mx-auto max-w-[680px] px-6 pt-12 pb-24 md:pt-16">
          <Link
            href={BLOG_HREF}
            className="inline-flex items-center gap-2 font-sans text-[14px] font-medium text-text-muted transition-colors hover:text-text"
          >
            <ArrowLeft size={16} />
            <span lang="en">Blog</span>
          </Link>

          <header className="mt-8 border-b border-border pb-8">
            <h1 className="font-sans text-[32px] font-normal leading-[1.2] text-text md:text-[40px]">
              {post.title}
            </h1>
            <p lang="en" className="mt-4 font-mono text-[13px] text-text-muted">
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            </p>
            <p className="mt-4 text-[17px] leading-[1.6] text-text-muted">{post.description}</p>
            {post.tags.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-border px-3 py-1 font-sans text-[12px] text-text-muted"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            )}
          </header>

          {/* break-words keeps long URLs from widening the page on phones */}
          <div className="mt-4 break-words">
            <MarkdownContent content={post.content} />
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
