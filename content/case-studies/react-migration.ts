import type { CaseStudySection } from "../types.js";

export const reactMigrationCaseStudy: CaseStudySection[] = [
  {
    id: "constraint",
    title: "Change the engine without stopping the car",
    blocks: [
      {
        kind: "text",
        paragraphs: [
          "The app was more than 50,000 lines of production code on React 16. I led its move to React 18 and shipped it with no downtime.",
        ],
      },
    ],
  },
  {
    id: "bundle",
    title: "Half the code to download",
    blocks: [
      {
        kind: "text",
        paragraphs: [
          "The migration was also the moment to change how the app loaded. With code splitting and lazy loading, the browser fetches a page's code when someone opens that page, not all of it at the start. That halved the bundle size, and responsiveness improved by 20%.",
        ],
      },
      { kind: "demo", demo: "bundle-split" },
    ],
  },
];
