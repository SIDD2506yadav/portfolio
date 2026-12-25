import type { MetaDescriptor } from "react-router";
import { profile } from "@content/profile.js";

type PageMeta = { title?: string; description: string; path: string };

const shareImage = `${profile.siteUrl}/og-preview.png`;

/** Title, description, canonical link and share preview for one page. */
export function pageMeta({
  title,
  description,
  path,
}: PageMeta): MetaDescriptor[] {
  const fullTitle = title
    ? `${title} — ${profile.name}`
    : `${profile.name} — ${profile.headline}`;
  const url = `${profile.siteUrl}${path}`;

  return [
    { title: fullTitle },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: url },
    { property: "og:site_name", content: profile.fullName },
    { property: "og:locale", content: "en_IN" },
    { property: "og:image", content: shareImage },
    { property: "og:image:type", content: "image/png" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: `${profile.name}'s portfolio` },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}

export const notFoundMeta: MetaDescriptor[] = [
  { title: `Page not found — ${profile.name}` },
  { name: "robots", content: "noindex" },
];
