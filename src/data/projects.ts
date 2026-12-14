import type { ComponentType } from "react";
import { Bot, Workflow, type LucideIcon } from "lucide-react";
import { DevoCopilotCardPreview } from "@/components/DevoCopilot/DevoCopilotCardPreview";

export type Project = {
  number: string;
  title: string;
  type: string;
  description: string;
  stack: string[];
  icon: LucideIcon;
  preview?: ComponentType;
  previewImage?: string;
  previewAlt?: string;
  previewHref?: string;
  previewExternal?: boolean;
  cta: {
    label: string;
    href: string;
    external?: boolean;
  };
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
    previewImage: "/koflip-preview.png",
    previewAlt: "Koflip real-estate platform preview",
    previewHref: "https://koflip.com/",
    previewExternal: true,
    cta: {
      label: "Visit live site",
      href: "https://koflip.com/",
      external: true,
    },
  },
  {
    number: "02",
    title: "Devo SOAR AI Copilot",
    type: "Agentic AI · Security automation",
    description:
      "An end-to-end copilot for analysing, configuring and extending SOAR playbooks through natural-language tool orchestration.",
    stack: ["React", "TypeScript", "Scala", "Ollama", "SSE"],
    icon: Workflow,
    preview: DevoCopilotCardPreview,
    previewHref: "/work/devo-ai-copilot",
    cta: {
      label: "View case study",
      href: "/work/devo-ai-copilot",
    },
  },
];
