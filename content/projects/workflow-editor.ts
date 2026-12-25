import type { Project } from "../types.js";

export const workflowEditor: Project = {
  slug: "workflow-editor",
  name: "Interactive workflows",
  shortName: "Workflow editor",
  category: "Visual editor",
  headline: "A drag-and-drop editor for building workflows",
  organisation: "Devo",
  contribution: "Built interactive workflows with JointJS",
  problem: "Workflows needed to be built and changed visually in the browser.",
  summary:
    "A visual canvas for building and rearranging workflows in the browser.",
  highlights: [
    "Users add new nodes, drag and rearrange them, and zoom in on the canvas.",
  ],
  stack: ["React", "JointJS"],
  metrics: [],
};
