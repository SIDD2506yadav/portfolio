import type { Project } from "../types.js";

export const koflip: Project = {
  slug: "koflip",
  name: "Koflip",
  shortName: "Koflip",
  category: "Real-estate investment platform",
  headline: "Where homeowners and investors renovate property together",
  organisation: "Freelance",
  contribution: "Full-stack development",
  problem:
    "Homeowners with a property to renovate and investors who want to back one needed a shared place to assess and agree a deal.",
  summary:
    "A Miami real-estate platform connecting homeowners and investors, with interactive deal tools, portfolio views, and a ChatGPT-powered AI assistant.",
  highlights: [
    "Homeowners discover properties and submit flip requests; investors choose how much of a renovation to back.",
    "Evaluation dashboards chart projected value growth against renovation costs.",
    "Admin tools cover reviewing and negotiating proposals.",
    "Integrates Google authentication and third-party APIs.",
  ],
  stack: ["React", "shadcn/ui", "Node.js", "PostgreSQL", "Redis", "OpenAI API"],
  metrics: [],
  period: { start: "Dec 2025", end: "Feb 2026" },
  liveUrl: "https://koflip.com/",
};
