import type { Project } from "../types.js";

export const reactMigration: Project = {
  slug: "react-migration",
  name: "React 16 to 18 migration",
  shortName: "React migration",
  category: "Frontend platform",
  headline: "A huge app brought up to date without going offline",
  organisation: "Devo",
  contribution: "Led the migration",
  problem:
    "A large production app had to move to a current version of React without interrupting its users.",
  summary:
    "Moving a production codebase of more than 50,000 lines to React 18 with zero downtime.",
  highlights: [
    "Kept the application running throughout, with a zero-downtime deployment.",
    "Halved the bundle size with lazy loading and code splitting.",
  ],
  stack: ["React", "Redux", "Webpack"],
  metrics: [
    { value: "50K+", label: "lines of code migrated" },
    { value: "50%", label: "smaller bundle" },
    { value: "20%", label: "better responsiveness" },
  ],
};
