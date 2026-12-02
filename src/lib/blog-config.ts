// The /blog index page is off while there are only a few posts: the navbar
// and the "Blog" back links scroll to the home page's blog section instead,
// and /blog redirects there. Set this to true to bring the index page back.
// Kept apart from blog.ts (which reads the file system) so client components
// such as the Navbar can import it.
export const BLOG_INDEX_ENABLED = false;

export const BLOG_HREF = BLOG_INDEX_ENABLED ? "/blog" : "/#blog";
