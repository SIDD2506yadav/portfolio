import { profile } from "@content/profile.js";
import { pagePaths } from "@content/projects/index.js";

export function loader() {
  const urls = pagePaths.map(
    (path) => `  <url><loc>${profile.siteUrl}${path}</loc></url>`,
  );
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n");
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
}
