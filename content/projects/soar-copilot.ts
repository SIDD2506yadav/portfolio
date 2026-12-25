import type { Project } from "../types.js";

export const soarCopilot: Project = {
  slug: "soar-copilot",
  name: "Devo SOAR AI Copilot",
  shortName: "AI copilot",
  category: "Agentic AI · Security automation",
  headline: "An AI assistant that asks before it changes anything",
  organisation: "Devo",
  contribution: "Designed and built alone, end to end",
  problem:
    "Understanding or changing a security playbook meant inspecting many nodes, settings and dependencies by hand.",
  summary:
    "An end-to-end copilot for analysing, configuring and extending SOAR playbooks through natural-language tool orchestration.",
  highlights: [
    "Runs a tool-calling loop over self-hosted, open-weight models and streams each step to the browser with SSE.",
    "Searches the node catalogue, fills in node forms and generates SQL from a plain-language request.",
    "Holds every proposed edit on the server until an analyst approves it.",
    "Compared several models with repeatable prompts and evaluation scripts. A LoRA fine-tuning experiment degraded quality and was not shipped.",
  ],
  stack: [
    "React",
    "TypeScript",
    "Scala",
    "Ollama",
    "SSE",
    "PostgreSQL",
    "Kubernetes",
  ],
  metrics: [
    { value: "Up to 70%", label: "less effort to build and analyse playbooks" },
  ],
};
