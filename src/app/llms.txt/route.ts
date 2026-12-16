import { miniProjects, profile, projects } from "@/data/portfolio";
import { getAllPosts } from "@/lib/blog";
import { absoluteUrl } from "@/lib/site";

// /llms.txt (llmstxt.org): a plain Markdown map of the site for AI assistants
// and their crawlers. Built from the same data as the pages, so it never drifts.
export const dynamic = "force-static";

export function GET() {
  const posts = getAllPosts();

  const lines = [
    `# ${profile.name}`,
    "",
    `> ${profile.role} based in ${profile.location}. ${profile.tagline}`,
    "",
    profile.description.paragraph1,
    "",
    "## Blog",
    "",
    ...posts.map(
      (post) => `- [${post.title}](${absoluteUrl(`/blog/${post.slug}`)}): ${post.description}`,
    ),
    "",
    "## Projects",
    "",
    ...projects.map(
      (project) =>
        `- [${project.title}](${absoluteUrl(`/projects/${project.name}`)}): ${project.description}`,
    ),
    ...miniProjects.map((project) => `- [${project.title}](${project.repoUrl}): ${project.description}`),
    "",
    "## Links",
    "",
    `- [Portfolio](${absoluteUrl("/")})`,
    `- [GitHub](${profile.socials.github})`,
    `- [LinkedIn](${profile.socials.linkedin})`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
