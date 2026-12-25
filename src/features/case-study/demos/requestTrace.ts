export const lanes = [
  { name: "Browser", detail: "React" },
  { name: "Copilot backend", detail: "Scala" },
  { name: "SOAR platform", detail: "Playbooks and nodes" },
  { name: "Model", detail: "Ollama, self-hosted" },
];

const [BROWSER, BACKEND, PLATFORM, MODEL] = [0, 1, 2, 3];

export type TraceStep = {
  from: number;
  to: number;
  title: string;
  text: string;
  sample: string;
};

/** One edit request, in order. Samples are illustrative, not real payloads. */
export const traceSteps: TraceStep[] = [
  {
    from: BROWSER,
    to: BACKEND,
    title: "The analyst asks",
    text: "The message goes to the backend along with the playbook that's open.",
    sample: "“Return the latest event time too.”",
  },
  {
    from: BACKEND,
    to: MODEL,
    title: "The model gets the question and its tools",
    text: "The backend sends the conversation plus a description and input schema for every tool.",
    sample: "tools: get_playbook_graph, get_node_details, edit_node …",
  },
  {
    from: MODEL,
    to: BACKEND,
    title: "It asks to look at a node",
    text: "The model can't touch the platform. It can only ask the backend to run a tool.",
    sample: 'get_node_details({ node: "Check reputation" })',
  },
  {
    from: BACKEND,
    to: PLATFORM,
    title: "The backend looks it up",
    text: "The lookup runs with the analyst's own session, so their permissions apply.",
    sample: "Session: the analyst's",
  },
  {
    from: PLATFORM,
    to: MODEL,
    title: "The answer goes back to the model",
    text: "The result passes through the backend. The model can ask for more, as many times as it needs.",
    sample: "SELECT ip, COUNT(*) AS hits FROM alert_events …",
  },
  {
    from: MODEL,
    to: BACKEND,
    title: "The model proposes an edit",
    text: "The backend stores the new values. Nothing in the playbook has changed yet.",
    sample: "edit_node → stored, waiting for approval",
  },
  {
    from: BACKEND,
    to: BROWSER,
    title: "The analyst sees the proposal",
    text: "Tool calls and text stream to the browser as they happen, ending with a change to review.",
    sample: "Approve or reject?",
  },
  {
    from: BROWSER,
    to: BACKEND,
    title: "The analyst approves",
    text: "The browser says which proposal was approved. It never sends the values back.",
    sample: "message ID + tool call ID",
  },
  {
    from: BACKEND,
    to: PLATFORM,
    title: "The stored edit is applied",
    text: "The backend applies what was reviewed, and the conversation carries on from there.",
    sample: "Node updated",
  },
];
