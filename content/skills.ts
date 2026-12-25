import type { SkillGroup } from "./types.js";

export const skillGroups: SkillGroup[] = [
  {
    name: "Languages",
    skills: [
      "JavaScript (ES6+)",
      "TypeScript",
      "Python",
      "Scala",
      "Java",
      "SQL",
      "HTML",
      "CSS",
      "Liquid",
    ],
  },
  {
    name: "Frontend",
    skills: [
      "React",
      "Redux",
      "JointJS",
      "Webpack",
      "Tailwind CSS",
      "Ant Design",
      "shadcn/ui",
    ],
  },
  { name: "Backend", skills: ["Node.js", "Express", "GraphQL", "REST APIs"] },
  { name: "Databases", skills: ["PostgreSQL", "Redis", "MySQL", "BigQuery"] },
  {
    name: "Cloud and DevOps",
    skills: [
      "Kubernetes",
      "AWS Lambda",
      "Google Pub/Sub",
      "Cloudflare",
      "GitHub Actions",
    ],
  },
  {
    name: "AI and LLMs",
    skills: [
      "Ollama",
      "Open-weight LLMs",
      "LoRA fine-tuning",
      "Tool calling",
      "LLM evaluation",
      "OpenAI API",
    ],
  },
];
