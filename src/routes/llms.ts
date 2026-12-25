import { profile } from "@content/profile.js";
import { projectPath, projects } from "@content/projects/index.js";
import { services } from "@content/services.js";

/** A plain-text guide to the site for AI tools. See https://llmstxt.org */
export function loader() {
  const link = (name: string, url: string, note: string) =>
    `- [${name}](${url}): ${note}`;
  const text = [
    `# ${profile.fullName}`,
    "",
    `> ${profile.headline}. ${profile.summary}`,
    "",
    "## Services",
    "",
    ...services.map(({ name, summary }) => `- ${name}: ${summary}`),
    "",
    "## Projects",
    "",
    ...projects.map(({ name, slug, summary }) =>
      link(name, `${profile.siteUrl}${projectPath(slug)}`, summary),
    ),
    "",
    "## Contact",
    "",
    link("Email", `mailto:${profile.email}`, "Project enquiries"),
    link("Resume", `${profile.siteUrl}${profile.resumePath}`, "PDF"),
    link("GitHub", profile.githubUrl, "Source code"),
    link("LinkedIn", profile.linkedinUrl, "Professional profile"),
    "",
  ].join("\n");
  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
