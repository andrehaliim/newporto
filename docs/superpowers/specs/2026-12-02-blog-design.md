# Blog — Design

Status: approved 2026-12-02

## Intent

A place on the portfolio to share knowledge and experiences, for anyone who
finds it. Andre writes each post as a Markdown file with frontmatter; Claude
copies it into the site. Every post must look the same without any per-post
styling.

- **Non-goals (for now):** comments, search, per-tag pages, RSS, CMS,
  pagination, table of contents.
- **Anti-goals:** posts that look different from each other; having to add
  anything to the `.md` just for presentation.

## Approaches

- **A. Render Markdown (`react-markdown` + `remark-gfm` + `gray-matter`)** —
  chosen. The `.md` stays the source of truth; styling lives in one component.
- B. MDX (`@next/mdx`) — rejected: heavier config, frontmatter needs plugins,
  stray `<` in prose can break the build.
- C. Hand-convert each post to TS/TSX — rejected: consistency depends on manual
  conversion, `.md` stops being the source.

## Structure

- `content/blog/<slug>.md` — posts, copied as-is.
- `public/blog/<slug>/` — images referenced by the post (only referenced files
  are copied).
- `src/lib/blog.ts` — reads all posts, validates frontmatter (`title`,
  `description`, `date`, `slug` required; `tags` optional), sorts newest first.
  Missing fields fail the build with a clear message.
- `/blog` — list of all posts.
- `/blog/[slug]` — post page, statically generated with `generateStaticParams`;
  `dynamicParams = false` so unknown slugs 404.

## Post page

- Back link "← Blog", title (40px, weight 400), meta line (date · reading time
  · tags), description as lead.
- Body 16px with relaxed line height; text column ~680px.
- Blockquote: surface-soft background, coral left border.
- Images: rounded, hairline border, alt text shown as caption, plain `<img>`
  with lazy loading (Markdown carries no dimensions for `next/image`).
- Tables: hairline borders, horizontal scroll on narrow screens.
- External links open in a new tab. `<article lang="id">`.
- Uses the existing design tokens (Inter, ink/body colours, hairline, coral)
  and works in light and dark themes.

## Home and navigation

- New **Blog** section between Experience and Contact: 3 latest posts as text
  cards (title, date, description) and an "All posts →" link. Contact's
  section number shifts to 05.
- Navbar gains "Blog" → `/blog`; other items change from `#id` to `/#id` so
  they work from blog pages.
- Blog pages use the same Navbar and Footer as the home page.

## Calls made by Claude (open to correction)

- UI chrome (labels, dates, "min read") stays English like the rest of the
  site; post content is in whatever language it is written.
- No cover image yet; an optional `cover` field can be added later.

## Workflow for new posts

Andre sends the `.md` and its image folder; Claude copies the post to
`content/blog/`, the referenced images to `public/blog/<slug>/`, and checks that
every referenced image exists.
