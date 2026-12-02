import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PostCard from "@/components/blog/PostCard";
import { getAllPosts } from "@/lib/blog";
import { BLOG_INDEX_ENABLED } from "@/lib/blog-config";

export const metadata: Metadata = {
  title: "Blog — Andre Haliim",
  description: "Notes and lessons from building and shipping apps.",
};

export default function BlogPage() {
  // Temporary (307) so the page can come back without browsers caching this.
  if (!BLOG_INDEX_ENABLED) redirect("/#blog");

  const posts = getAllPosts();

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="mx-auto max-w-5xl px-6 py-24">
          <h1 className="font-sans text-[32px] font-normal leading-[1.2] text-text md:text-[40px]">
            Blog
          </h1>
          <p className="mt-3 max-w-xl text-[16px] leading-[1.6] text-text-muted">
            Notes and lessons from building and shipping apps.
          </p>

          {posts.length > 0 ? (
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            <p className="mt-10 text-[16px] text-text-muted">No posts yet.</p>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
