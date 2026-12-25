import type { CaseStudySection } from "../types.js";

// Keep this general. The internal design is Devo's and must not be described here.
export const multiTenancyCaseStudy: CaseStudySection[] = [
  {
    id: "need",
    title: "Separate data, one overview",
    blocks: [
      {
        kind: "text",
        paragraphs: [
          "Managed security providers look after many customers at once. Each customer's data has to stay separate, while the provider needs to see and manage all of them from one place.",
        ],
      },
      { kind: "demo", demo: "tenant-view" },
    ],
  },
  {
    id: "part",
    title: "My part in it",
    blocks: [
      {
        kind: "text",
        paragraphs: [
          "This was a team project. I rewrote the commands and playbook modules so that they work with each customer's own service.",
        ],
      },
    ],
  },
];
