import type { Service } from "./types.js";

export const services: Service[] = [
  {
    id: "ai-agents",
    name: "AI assistants and agents",
    shortName: "AI assistant",
    need: "An AI assistant",
    summary:
      "Assistants that work inside your product, use real tools and ask before they act.",
    projectSlugs: ["soar-copilot", "koflip"],
  },
  {
    id: "platforms",
    name: "Web platforms and dashboards",
    shortName: "Web platform",
    need: "A web platform",
    summary:
      "Full-stack products with accounts, admin tools and data people can act on.",
    projectSlugs: ["koflip", "lumino", "multi-tenancy"],
  },
  {
    id: "shopify",
    name: "Shopify apps and integrations",
    shortName: "Shopify app",
    need: "A Shopify app",
    summary:
      "Store features and event pipelines that connect the tools a brand already uses.",
    projectSlugs: ["lumino"],
  },
  {
    id: "editors",
    name: "Interactive editors",
    shortName: "Visual editor",
    need: "A visual editor",
    summary: "Canvases where people build and rearrange things visually.",
    projectSlugs: ["workflow-editor", "soar-copilot"],
  },
  {
    id: "modernisation",
    name: "Frontend modernisation",
    shortName: "Faster frontend",
    need: "A faster version of my app",
    summary:
      "Upgrades that make an existing app faster without taking it offline.",
    projectSlugs: ["react-migration"],
  },
];
