import type { CaseStudySection } from "../types.js";

export const luminoCaseStudy: CaseStudySection[] = [
  {
    id: "product",
    title: "One app in place of several",
    blocks: [
      {
        kind: "text",
        paragraphs: [
          "I was the founding engineer, and the only one. I built the frontend and backend and worked on the infrastructure, taking the app from nothing to a first release in under six weeks.",
        ],
      },
      {
        kind: "points",
        items: [
          {
            title: "Promotion banners",
            text: "Store owners run offers on their own storefront.",
          },
          {
            title: "Google login",
            text: "Shoppers sign in to the store with their Google account.",
          },
          {
            title: "GA4 analytics",
            text: "Store activity reaches Google Analytics from inside the app.",
          },
          {
            title: "Live carts",
            text: "Owners see what shoppers have in their carts.",
          },
        ],
      },
    ],
  },
  {
    id: "events",
    title: "Letting each store decide where its events go",
    blocks: [
      {
        kind: "text",
        paragraphs: [
          "The hardest part was configuration. I built a settings form where each store owner chooses where their events are sent.",
          "Events also arrived with details missing. The app filled those in from a cache before passing them on.",
        ],
      },
      { kind: "demo", demo: "event-router" },
    ],
  },
  {
    id: "running",
    title: "How it ran",
    blocks: [
      {
        kind: "points",
        items: [
          {
            title: "Serverless event handling",
            text: "AWS Lambda and Google Pub/Sub moved Shopify events to GA4, CleverTap and HubSpot.",
          },
          {
            title: "Caching at the edge",
            text: "Cloudflare caching and faster data retrieval cut backend latency by 20%.",
          },
          {
            title: "Automated releases",
            text: "GitHub Actions handled deployments, so every release went out the same way.",
          },
        ],
      },
    ],
  },
];
