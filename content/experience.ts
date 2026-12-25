import type { Role } from "./types.js";

export const experience: Role[] = [
  {
    company: "Devo",
    title: "Software Development Engineer II",
    location: "Noida, India",
    period: { start: "Mar 2024", end: "Present" },
    summary:
      "I build the AI copilot, workflow tools and parts of the platform behind a security product.",
    highlights: [
      "Built an **agentic AI copilot** for the SOAR platform alone, end to end, cutting playbook build and analysis effort by **up to 70%**.",
      "Evaluated **LoRA fine-tuning** across 100+ examples and 500+ training steps. It made the model worse, so it was not shipped.",
      "Worked with the team on **MSSP multi-tenancy** across Kubernetes and PostgreSQL, giving parent organisations one view of their child tenants for **80+ customers**.",
      "Led the migration of a **50K+ line** production codebase from React 16 to 18 with zero downtime, halving the bundle size and improving responsiveness by **20%**.",
      "Built interactive workflows with **JointJS**, where users add nodes, drag and rearrange them, and zoom.",
    ],
  },
  {
    company: "Lumino Labs",
    title: "Founding Software Engineer",
    location: "Noida, India",
    period: { start: "Sep 2023", end: "Mar 2024" },
    summary:
      "As the only engineer, I built and launched a Shopify app in under six weeks.",
    highlights: [
      "Built and launched a **Shopify app** as the only engineer, delivering the MVP in **under six weeks** and serving 10–20 brands.",
      "Developed event integrations that sync store activity with **GA4, CleverTap and HubSpot**, with a form for choosing where each store's events go.",
      "Used Cloudflare caching and faster API data retrieval to reduce backend latency by **20%**.",
    ],
  },
  {
    company: "Byju's Exam Prep",
    title: "Software Developer Intern",
    location: "Noida, India",
    period: { start: "Jan 2023", end: "Sep 2023" },
    summary:
      "I built mock tests, course tools and live-class features for teachers and students.",
    highlights: [
      "Developed **mock-test** creation and assignment for teachers and students using React, Node.js and PostgreSQL.",
      "Built course management and live-class features with **React, Node.js and GraphQL**, increasing user interaction by **30%**.",
    ],
  },
];
