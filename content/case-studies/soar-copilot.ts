import type { CaseStudySection } from "../types.js";

export const soarCopilotCaseStudy: CaseStudySection[] = [
  {
    id: "problem",
    title: "A playbook is a program you can't skim",
    blocks: [
      {
        kind: "text",
        paragraphs: [
          "Security teams automate their response work in SOAR playbooks: visual programs made of integrations, operators and smaller workflows. To understand or change one, an analyst had to open nodes one at a time and work out how they depended on each other.",
          "I built a copilot that lives beside the playbook editor. Analysts ask it to explain a playbook, change a node or add a new one, in plain language.",
        ],
      },
      {
        kind: "points",
        items: [
          {
            title: "Meaning comes from position",
            text: "What a node does depends on where it sits in the graph and what the nodes before it produce.",
          },
          {
            title: "Forms are different for every node",
            text: "Each has its own inputs, sometimes across several pages, and some only make sense after an earlier node has run.",
          },
          {
            title: "Mistakes are expensive",
            text: "These playbooks do real security work, so nothing could change without the analyst agreeing to it.",
          },
        ],
      },
    ],
  },
  {
    id: "request",
    title: "Follow one request through the system",
    blocks: [
      {
        kind: "text",
        paragraphs: [
          "An analyst asks for a query to return the latest event time as well. Step through what happens next.",
        ],
      },
      { kind: "demo", demo: "request-trace" },
    ],
  },
  {
    id: "decisions",
    title: "The decisions that shaped it",
    blocks: [
      {
        kind: "decisions",
        items: [
          {
            choice: "Let the model choose its tools",
            insteadOf: "hard-coding a fixed sequence of steps",
            because:
              "Analysts ask very different things. I described each platform operation as a tool with a JSON input schema, and the model picks the next one from the request and the results so far.",
          },
          {
            choice: "Run every tool in the backend",
            insteadOf: "letting the browser or the model act directly",
            because:
              "The Scala service runs each operation with the analyst's own session, so the platform's existing permissions always apply.",
          },
          {
            choice: "Fetch context when it's needed",
            insteadOf: "sending the whole playbook up front",
            because:
              "The context window is limited, and a node's output doesn't exist until it has run. The model asks for nodes, connections and schemas as the task requires.",
          },
          {
            choice: "Treat a failed tool as an answer",
            insteadOf: "stopping the conversation",
            because:
              "The error goes back to the model as a result, so it can explain what went wrong or try another way. The analyst sees the failed step too.",
          },
          {
            choice: "Share one service between customers",
            insteadOf: "running a copilot for each one",
            because:
              "It avoided the cost of a separate service per customer. Conversations are still stored in each customer's own database schema.",
          },
        ],
      },
    ],
  },
  {
    id: "approval",
    title: "The analyst has the last word",
    blocks: [
      {
        kind: "text",
        paragraphs: [
          "The copilot can only propose an edit. The proposed values stay on the server, and the browser never sends them back. It sends which proposal was approved, so what gets applied is exactly what was reviewed.",
        ],
      },
      { kind: "demo", demo: "query-approval" },
    ],
  },
  {
    id: "forms",
    title: "One renderer for every node's form",
    blocks: [
      {
        kind: "text",
        paragraphs: [
          "Node forms arrive from the backend as JSON Schema. I built a renderer that turns each field into the right React control, including SQL editors, multi-selects and inputs that accept templates.",
          "Extra hints carry meaning that a control can't show. A select might really be a reference to another node, and both the form and the model need to know that.",
        ],
      },
      { kind: "demo", demo: "form-renderer" },
    ],
  },
  {
    id: "context",
    title: "Fitting a long conversation into a fixed window",
    blocks: [
      {
        kind: "text",
        paragraphs: [
          "The context window is budgeted between the system prompt, the knowledge base, room for the reply and the conversation. When it fills up, the backend trims older messages and tool results. A trimmed result leaves a note telling the model it can ask for it again.",
        ],
      },
      { kind: "demo", demo: "context-budget" },
    ],
  },
  {
    id: "models",
    title: "Choosing a model, and rejecting my own",
    blocks: [
      {
        kind: "text",
        paragraphs: [
          "I compared open-weight models with repeatable prompts, Python evaluation scripts and testing in the interface. I looked at tool use, how well they followed instructions and the quality of their analysis.",
        ],
      },
      {
        kind: "comparison",
        items: [
          { name: "Gemma 4", verdict: "Chosen" },
          {
            name: "Muse-Glimmer",
            verdict: "Too heavy",
            text: "Strong at analysis and following instructions, but it needed more resources than the deployment allowed.",
          },
          { name: "Qwen 3 variants", verdict: "Tested" },
          { name: "GPT-OSS", verdict: "Tested" },
          {
            name: "My LoRA fine-tune",
            verdict: "Not shipped",
            text: "Trained on 100+ examples over 500+ steps. Its grammar got worse and it sometimes stopped mid-reply, so I left it out.",
          },
        ],
      },
    ],
  },
  {
    id: "built",
    title: "What I built",
    blocks: [
      {
        kind: "text",
        paragraphs: [
          "I designed and built all of it, from the chat panel to the model integration.",
        ],
      },
      {
        kind: "lists",
        groups: [
          {
            title: "Frontend",
            items: [
              "Copilot chat, with an expanded view and history",
              "Live display of each tool call as it streams in",
              "Form rendering and validation",
              "Review and approval of proposed changes",
            ],
          },
          {
            title: "Backend and AI",
            items: [
              "Tool definitions, execution and error handling in Scala",
              "Streaming over server-sent events",
              "Approval endpoints and stored proposals",
              "Ollama integration and model evaluation",
            ],
          },
        ],
      },
    ],
  },
];
