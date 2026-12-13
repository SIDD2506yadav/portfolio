import { Bot, Workflow, type LucideIcon } from "lucide-react";

export type Project = {
  number: string;
  title: string;
  type: string;
  description: string;
  stack: string[];
  icon: LucideIcon;
  url?: string;
  image?: string;
  caseStudyPath?: string;
};

export const projects: Project[] = [
  {
    number: "01",
    title: "Koflip",
    type: "Real-estate investment platform",
    description:
      "A Miami real-estate platform connecting homeowners and investors, with interactive deal tools, portfolio views, and a ChatGPT-powered AI assistant.",
    stack: ["React", "shadcn/ui", "Node.js", "OpenAI APIs"],
    icon: Bot,
    url: "https://koflip.com/",
    image: "/koflip-preview.png",
  },
  {
    number: "02",
    title: "Devo SOAR AI Copilot",
    type: "Agentic AI · Security automation",
    description:
      "An end-to-end copilot for analysing, configuring and extending SOAR playbooks through natural-language tool orchestration.",
    stack: ["React", "TypeScript", "Scala", "Ollama", "SSE"],
    icon: Workflow,
    caseStudyPath: "/work/devo-ai-copilot",
  },
];
