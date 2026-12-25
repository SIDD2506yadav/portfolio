import { projectPath } from "@content/projects/index.js";

const general = [
  "Could you build a Shopify app?",
  "What have you built with AI?",
  "Are you free for a project?",
];

/** Each one can be answered from that project's content. */
const byProject: Record<string, string[]> = {
  "soar-copilot": [
    "How does the approval step work?",
    "Why wasn't the fine-tuned model used?",
    "Could you add an assistant to my product?",
  ],
  koflip: [
    "What did you build for Koflip?",
    "What can investors do on it?",
    "Could you build a property site for us?",
  ],
  lumino: [
    "What was the hardest part of this?",
    "How long did it take?",
    "Could you build an app for my store?",
  ],
  "workflow-editor": [
    "What can people do in the editor?",
    "What was it built with?",
    "Could you build a visual editor for us?",
  ],
  "react-migration": [
    "How did the bundle get smaller?",
    "Was there any downtime?",
    "Could you update our old app?",
  ],
  "multi-tenancy": [
    "What was your part in this?",
    "Why does the data have to stay separate?",
    "Could you build this for our product?",
  ],
};

const byPath = Object.fromEntries(
  Object.entries(byProject).map(([slug, questions]) => [
    projectPath(slug),
    questions,
  ]),
);

export const suggestionsFor = (path: string): string[] =>
  byPath[path] ?? general;
