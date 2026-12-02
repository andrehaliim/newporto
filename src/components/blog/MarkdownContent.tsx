import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import type { ImageSize } from "@/lib/blog";

// Every post goes through this one map, so all posts share the same look.
// Posts never carry their own styling.
const baseComponents: Components = {
  h2: ({ node: _node, ...props }) => (
    <h2
      className="mt-14 mb-4 scroll-mt-24 font-sans text-[24px] font-normal leading-[1.35] tracking-[0.12px] text-text"
      {...props}
    />
  ),
  h3: ({ node: _node, ...props }) => (
    <h3 className="mt-10 mb-3 font-sans text-[18px] font-medium leading-[1.4] text-text" {...props} />
  ),
  // Images render as <figure>, which is not allowed inside a <p>. A paragraph
  // holding only an image becomes the bare figure; one mixing images with
  // text becomes a <div>.
  p: ({ node, children }) => {
    const kids = node?.children ?? [];
    const isImg = (n: (typeof kids)[number]) => n.type === "element" && n.tagName === "img";
    if (kids.length > 0 && kids.every((n) => isImg(n) || (n.type === "text" && !n.value.trim()))) {
      return <>{children}</>;
    }
    const Tag = kids.some(isImg) ? "div" : "p";
    return <Tag className="my-5 text-[16px] leading-[1.75] text-text-body">{children}</Tag>;
  },
  a: ({ node: _node, href = "", ...props }) => {
    const external = /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        className="text-accent-2 underline underline-offset-4 decoration-accent-2/40 hover:decoration-accent-2 transition-colors"
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...props}
      />
    );
  },
  strong: ({ node: _node, ...props }) => <strong className="font-semibold text-text" {...props} />,
  ul: ({ node: _node, ...props }) => (
    <ul className="my-5 list-disc space-y-2 pl-6 text-[16px] leading-[1.75] text-text-body marker:text-accent-pink" {...props} />
  ),
  ol: ({ node: _node, ...props }) => (
    <ol className="my-5 list-decimal space-y-2 pl-6 text-[16px] leading-[1.75] text-text-body marker:text-text-muted" {...props} />
  ),
  li: ({ node: _node, ...props }) => <li className="pl-1" {...props} />,
  blockquote: ({ node: _node, ...props }) => (
    <blockquote
      className="my-6 rounded-r-[10px] border-l-2 border-accent-pink bg-surface-soft px-5 py-1 [&_p]:my-3 [&_p]:text-[15px]"
      {...props}
    />
  ),
  hr: () => <hr className="my-12 border-border" />,
  table: ({ node: _node, ...props }) => (
    <div className="my-6 overflow-x-auto rounded-[10px] border border-border">
      <table className="w-full border-collapse text-left text-[15px] leading-[1.5]" {...props} />
    </div>
  ),
  thead: ({ node: _node, ...props }) => <thead className="bg-surface-soft" {...props} />,
  th: ({ node: _node, ...props }) => (
    <th className="border-b border-border px-4 py-3 font-medium text-text" {...props} />
  ),
  td: ({ node: _node, ...props }) => (
    <td className="border-b border-border px-4 py-3 align-top text-text-body [tr:last-child>&]:border-b-0" {...props} />
  ),
  // Inline code gets a pill; inside a fenced block the pill is reset.
  code: ({ node: _node, ...props }) => (
    <code
      className="rounded-[6px] bg-surface-soft px-1.5 py-0.5 font-mono text-[0.9em] text-text [pre_&]:rounded-none [pre_&]:bg-transparent [pre_&]:p-0 [pre_&]:text-[14px]"
      {...props}
    />
  ),
  pre: ({ node: _node, ...props }) => (
    <pre
      className="my-6 overflow-x-auto rounded-[10px] border border-border bg-surface-soft p-4 font-mono text-[14px] leading-[1.6] text-text"
      {...props}
    />
  ),
};

// width/height only reserve the space (the aspect ratio); the classes still
// scale the image to the column width.
function imageComponent(imageSizes: Record<string, ImageSize>): Components["img"] {
  return function MarkdownImage({ node: _node, src, alt = "" }) {
    const source = typeof src === "string" ? src : undefined;
    const size = source ? imageSizes[source] : undefined;
    return (
      <figure className="my-8">
        {/* Markdown images go through sharp at build time instead of next/image. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={source}
          alt={alt}
          width={size?.width}
          height={size?.height}
          loading="lazy"
          decoding="async"
          className="h-auto w-full rounded-[10px] border border-border bg-surface-soft"
        />
        {alt && (
          <figcaption className="mt-2 text-center font-sans text-[13px] leading-[1.4] text-text-muted">
            {alt}
          </figcaption>
        )}
      </figure>
    );
  };
}

export default function MarkdownContent({
  content,
  imageSizes = {},
}: {
  content: string;
  imageSizes?: Record<string, ImageSize>;
}) {
  const components: Components = { ...baseComponents, img: imageComponent(imageSizes) };
  return (
    <Markdown remarkPlugins={[remarkGfm]} components={components}>
      {content}
    </Markdown>
  );
}
