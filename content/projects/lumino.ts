import type { Project } from "../types.js";

export const lumino: Project = {
  slug: "lumino",
  name: "Lumino Shopify app",
  shortName: "Lumino",
  category: "E-commerce analytics",
  headline: "A Shopify app that shows store owners what shoppers are doing",
  organisation: "Lumino Labs",
  contribution:
    "Only engineer: frontend, backend and part of the infrastructure",
  problem:
    "D2C brands needed analytics, promotions and event tracking in one app for their Shopify stores.",
  summary:
    "A Shopify app that gives D2C brands analytics, promotions and event tracking.",
  highlights: [
    "Store owners can run promotion banners, add Google login, connect GA4 analytics and see live carts.",
    "A settings form lets each store choose where its events are sent.",
    "Serverless middleware syncs Shopify events with GA4, CleverTap and HubSpot, filling in missing event details from a cache.",
    "GitHub Actions automates deployments and keeps releases consistent.",
  ],
  stack: [
    "React",
    "Node.js",
    "Shopify",
    "AWS Lambda",
    "Google Pub/Sub",
    "Cloudflare",
    "GitHub Actions",
  ],
  metrics: [
    { value: "Under 6 weeks", label: "from start to MVP" },
    { value: "10–20", label: "brands served" },
    { value: "20%", label: "lower backend latency" },
  ],
  period: { start: "Sep 2023", end: "Mar 2024" },
};
