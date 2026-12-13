
export const experience = [
  {
    role: "Software Developer Engineer II",
    company: "Devo",
    range: "Mar 2024 — Present",
    highlights: [
      <>
        Designed and developed an end-to-end{" "}
        <span className="text-cyan">agentic AI copilot</span> for the SOAR
        platform, implementing a tool-calling loop over self-hosted Ollama
        LLMs with SSE streaming for natural-language workflow analysis,
        editing, and execution.
      </>,
      <>
        Evaluated <span className="text-cyan">LoRA fine-tuning</span> across
        approximately 100 examples and 500 training steps to test performance
        gains, identifying a trade-off where adaptation degraded baseline
        grammar generation and informing model and tuning choices.
      </>,
      <>
        Introduced <span className="text-cyan">MSSP multitenant support</span>{" "}
        across Kubernetes and PostgreSQL, enabling parent organizations to
        manage child tenants and view combined data across isolated customer
        schemas, directly impacting <span className="text-cyan">80+ customers</span>.
      </>,
      <>
        Migrated a <span className="text-cyan">50K+ line</span> production
        codebase from React 16 to React 18 with{" "}
        <span className="text-cyan">zero downtime</span>, ensuring full
        backward compatibility.
      </>,
    ],
  },
  {
    role: "Founding Software Engineer",
    company: "Lumino Labs",
    range: "Sep 2023 — Feb 2024",
    highlights: [
      <>
        Architected and launched a <span className="text-cyan">Shopify app</span>{" "}
        combining analytics dashboards and revenue optimization mini-apps for
        D2C brands.
      </>,
      <>
        Collaborated directly with the CTO and founders to define product
        requirements and deliver the MVP in{" "}
        <span className="text-cyan">under six weeks</span>.
      </>,
      <>
        Implemented analytics pipelines and data visualization systems to
        deliver actionable insights for partner brands.
      </>,
      <>
        Optimized API performance and enhanced caching mechanisms to minimize
        data retrieval latency.
      </>,
    ],
  },
  {
    role: "Software Developer Intern",
    company: "Byju's Exam Prep",
    range: "Jan 2023 — Sep 2023",
    highlights: [
      <>
        Designed and deployed a feature allowing teachers to create and assign
        <span className="text-cyan"> mock tests</span>, streamlining content
        delivery.
      </>,
      <>
        Redesigned live class UI components, enhancing engagement and
        interaction metrics by <span className="text-cyan">30%</span>.
      </>,
      <>
        Developed full-stack modules using{" "}
        <span className="text-cyan">React, Express, and GraphQL</span> for
        content management and API efficiency.
      </>,
    ],
  },
];
