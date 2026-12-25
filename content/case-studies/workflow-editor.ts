import type { CaseStudySection } from "../types.js";

export const workflowEditorCaseStudy: CaseStudySection[] = [
  {
    id: "canvas",
    title: "Building by moving things around",
    blocks: [
      {
        kind: "text",
        paragraphs: [
          "At Devo I built interactive workflows with the JointJS diagram library. Users add nodes, drag them into place, rearrange them and zoom in.",
          "Here is a small canvas that works the same way. Add a step, then drag it somewhere better.",
        ],
      },
      { kind: "demo", demo: "workflow-canvas" },
    ],
  },
  {
    id: "since",
    title: "Where the idea went next",
    blocks: [
      {
        kind: "text",
        paragraphs: [
          "The AI copilot I built later works on workflows like these, reading the graph and proposing changes to it.",
        ],
      },
    ],
  },
];
