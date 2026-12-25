import type { CaseStudySection } from "../types.js";

export const koflipCaseStudy: CaseStudySection[] = [
  {
    id: "product",
    title: "Two sides of one deal",
    blocks: [
      {
        kind: "text",
        paragraphs: [
          "Koflip is a live platform for the Miami property market. Homeowners submit a property they'd like renovated. Investors find one they believe in and choose how much of the renovation to back.",
        ],
      },
    ],
  },
  {
    id: "deal",
    title: "Making the numbers easy to judge",
    blocks: [
      {
        kind: "text",
        paragraphs: [
          "The evaluation dashboards chart how much a property's value could grow against what the renovation costs. This small version shows the idea.",
        ],
      },
      { kind: "demo", demo: "deal-explorer" },
    ],
  },
  {
    id: "built",
    title: "What I built",
    blocks: [
      {
        kind: "lists",
        groups: [
          {
            title: "For homeowners and investors",
            items: [
              "Property discovery and flip requests",
              "Investment choices and portfolio views",
              "Evaluation dashboards",
              "An AI assistant powered by ChatGPT",
            ],
          },
          {
            title: "Behind the scenes",
            items: [
              "Admin tools to review and negotiate proposals",
              "Google sign-in",
              "Integrations with third-party APIs",
            ],
          },
        ],
      },
    ],
  },
];
