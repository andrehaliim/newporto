import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MarkdownContent from "@/components/blog/MarkdownContent";
import { formatPostDate, getAllPosts, getImageSizes, getPost, toIsoDateTime } from "@/lib/blog";
import { BLOG_HREF } from "@/lib/blog-config";
import { AUTHOR, SITE_NAME, absoluteUrl } from "@/lib/site";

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

  const url = `/blog/${post.slug}`;
  return {
    title: `${post.seoTitle} — ${AUTHOR.name}`,
    description: post.seoDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      siteName: SITE_NAME,
      locale: "id_ID",
      title: post.seoTitle,
      description: post.seoDescription,
      publishedTime: toIsoDateTime(post.date),
      modifiedTime: toIsoDateTime(post.updated),
      authors: [AUTHOR.url],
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

  const imageSizes = await getImageSizes(post.content);
  const url = absoluteUrl(`/blog/${post.slug}`);

  // Tells search engines and AI assistants who wrote the post, when, and in
  // which language. "<" is escaped so post text can never close the script tag.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: toIsoDateTime(post.date),
    dateModified: toIsoDateTime(post.updated),
    inLanguage: "id-ID",
    keywords: post.tags.join(", "),
    url,
    mainEntityOfPage: url,
    image: `${url}/opengraph-image`,
    author: {
      "@type": "Person",
      name: AUTHOR.name,
      url: AUTHOR.url,
      sameAs: AUTHOR.sameAs,
    },
    publisher: {
      "@type": "Person",
      name: AUTHOR.name,
      url: AUTHOR.url,
    },
  };

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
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
              <span>{AUTHOR.name}</span>
              <span aria-hidden="true"> · </span>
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
            <MarkdownContent content={post.content} imageSizes={imageSizes} />
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
