import { Activity, ArrowLeft, ArrowRight, Bot, Check, Code2, Cpu, Database, GitBranch, Layers3, LockKeyhole, MessageSquare, Search, ShieldCheck, Sparkles, Workflow, Zap } from "lucide-react";
import type { ReactNode } from "react";
import {Link} from 'react-router-dom'
import { AnalysisMock, ApprovalMock, ContextIndicatorMock, ToolDiscoveryMock, ToolExecutionMock, WelcomeMock } from "@/components/DevoCopilot/MockScreens";
import { motion } from "framer-motion";

const MotionLink = motion(Link);

const stack = ["React", "TypeScript", "Scala", "PostgreSQL", "Ollama", "SSE", "Kubernetes"];

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="font-mono text-[10px] uppercase tracking-[.18em] text-cyan">{children}</p>;
}
function SectionHeading({ n, title, copy }: { n: string; title: string; copy?: string }) {
  return <div className="mb-8 grid gap-3 md:grid-cols-[1fr_.8fr] md:items-end"><div><Eyebrow>{n} / Case study</Eyebrow><h2 className="mt-3 font-display text-3xl tracking-[-.05em] text-slate-50 sm:text-4xl">{title}</h2></div>{copy&&<p className="max-w-lg text-sm leading-6 text-mist">{copy}</p>}</div>;
}
function Feature({ icon:Icon, title, children }: { icon: typeof Bot; title:string; children:React.ReactNode }) {
 return <div className="border border-line bg-panel/60 p-5"><Icon size={18} className="text-cyan"/><h3 className="mt-4 text-sm font-semibold text-slate-100">{title}</h3><p className="mt-2 text-sm leading-6 text-mist">{children}</p></div>;
}
function Architecture() {
 const services = [
  { icon: Cpu, title: "Ollama model service", detail: "Self-hosted model inference", flow: "Model request ↔ response" },
  { icon: GitBranch, title: "SOAR platform tools", detail: "Playbook graph · node details · schemas · catalog · add / edit", flow: "Backend executes tool operations" },
  { icon: Database, title: "Tenant PostgreSQL", detail: "Conversation and message persistence", flow: "Tenant-scoped data" },
 ];
 return <div className="border border-line bg-[#0d1118] p-5 sm:p-7">
  <div className="mb-6 flex flex-wrap items-center justify-between gap-2"><Eyebrow>System architecture</Eyebrow><span className="font-mono text-[9px] text-mist">Simplified deployment + request flow</span></div>
  <div className="grid gap-3 lg:grid-cols-[.9fr_auto_1.1fr_auto_1fr] lg:items-stretch">
   <div className="flex flex-col justify-center border border-cyan/30 bg-cyan/5 p-4 text-center">
    <MessageSquare className="mx-auto text-cyan" size={21}/>
    <p className="mt-3 text-sm font-semibold text-slate-100">React copilot</p>
    <p className="mt-1 text-[10px] leading-5 text-mist">Chat · Workflow editor · Dynamic forms · Approval UI</p>
    <div className="mt-4 border-t border-cyan/20 pt-3 text-[9px] leading-4 text-cyan">POST chat request<br/>SSE response stream</div>
   </div>
   <div className="flex flex-col items-center justify-center gap-1 py-1 text-center text-[9px] text-mist lg:px-1">
    <ArrowRight className="rotate-90 text-cyan lg:rotate-0" size={18}/>
    <span>HTTP / SSE</span>
   </div>
   <div className="flex flex-col justify-center border border-line bg-panel p-4 text-center">
    <Code2 className="mx-auto text-cyan" size={21}/>
    <p className="mt-3 text-sm font-semibold text-slate-100">Scala copilot backend</p>
    <p className="mt-1 text-[10px] leading-5 text-mist">Conversation orchestration · Tool execution · Approval handling · Stream management</p>
    <span className="mt-4 border-t border-line pt-3 text-[9px] text-cyan">Orchestration boundary</span>
   </div>
   <div className="flex flex-col items-center justify-center gap-1 py-1 text-center text-[9px] text-mist lg:px-1">
    <ArrowRight className="rotate-90 text-cyan lg:rotate-0" size={18}/>
    <span>Internal service calls</span>
   </div>
   <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
    {services.map(({icon:Icon,title,detail,flow})=><div key={title} className="border border-line bg-panel/70 p-3">
     <div className="flex items-center gap-2"><Icon size={16} className="shrink-0 text-cyan"/><p className="text-xs font-semibold text-slate-100">{title}</p></div>
     <p className="mt-2 text-[10px] leading-4 text-mist">{detail}</p>
     <p className="mt-2 border-t border-line pt-2 font-mono text-[9px] text-cyan">{flow}</p>
    </div>)}
   </div>
  </div>
  <div className="mt-5 flex flex-col gap-2 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
   <p className="text-[10px] leading-5 text-mist">The backend coordinates model calls and platform operations; the browser does not call the model service directly.</p>
   <p className="shrink-0 font-mono text-[9px] text-slate-500">KUBERNETES · SEPARATE NAMESPACE</p>
  </div>
  <p className="mt-3 text-[9px] leading-4 text-slate-500">The copilot backend ran in a separate Kubernetes namespace. The Ollama model service ran in a separate tenant and was reached through an internal URL. Conversation data was persisted in each tenant's PostgreSQL schema.</p>
 </div>;
}


function ScreenNotes({ stage, title, items }: { stage: string; title: string; items: string[] }) {
 return <aside className="flex flex-col justify-center border border-line bg-panel/50 p-5 sm:p-6">
  <Eyebrow>{stage} / What to notice</Eyebrow>
  <h3 className="mt-3 font-display text-xl tracking-tight text-slate-100">{title}</h3>
  <ol className="mt-5 space-y-4">
   {items.map((item,index)=><li key={item} className="flex gap-3">
    <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-cyan/30 font-mono text-[10px] text-cyan">0{index+1}</span>
    <p className="pt-0.5 text-xs leading-5 text-mist">{item}</p>
   </li>)}
  </ol>
 </aside>;
}

function RequestWalkthrough() {
 const steps = [
  { n: "01", title: "Ask in context", detail: "The analyst sends a request from the playbook editor. The conversation is tied to the active playbook." },
  { n: "02", title: "Gather what matters", detail: "The backend gives the model relevant context and makes playbook tools available, including graph, node and schema lookups." },
  { n: "03", title: "Call platform tools", detail: "The model requests the operations it needs. The backend executes them and returns results to the model, which can request further calls." },
  { n: "04", title: "Prepare a proposal", detail: "For an edit, the copilot prepares proposed form values and presents the change for the analyst to review." },
  { n: "05", title: "Apply with approval", detail: "The analyst approves or rejects the proposal. Approved values are applied through the backend using the analyst's session." },
 ];
 return <section className="border-y border-line py-14">
  <div className="mb-8 max-w-2xl"><Eyebrow>One request, end to end</Eyebrow><h2 className="mt-3 font-display text-2xl tracking-[-.04em] text-slate-50 sm:text-3xl">From a question to a reviewed change.</h2><p className="mt-3 text-sm leading-6 text-mist">The same tool-calling loop supports read-only analysis and actions. When a request changes a playbook, approval remains a separate step.</p></div>
  <ol className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
   {steps.map((step,i)=><li key={step.n} className="bg-panel/70 p-4 sm:p-5">
    <span className="font-mono text-[10px] text-cyan">{step.n}</span>
    <h3 className="mt-5 text-sm font-semibold text-slate-100">{step.title}</h3>
    <p className="mt-2 text-xs leading-5 text-mist">{step.detail}</p>
   </li>)}
  </ol>
 </section>;
}

export default function DevoAiCopilotPage() {
 return <div className="relative min-h-screen overflow-hidden bg-ink text-slate-100">
  <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_at_top,rgba(34,211,238,.12),transparent_65%)]"/>
  <div className="relative mx-auto max-w-6xl px-5 pb-24 pt-10 sm:px-8">
   <MotionLink to="/#work" className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.14em] text-mist transition-colors hover:text-cyan"><ArrowLeft size={13}/> Back to selected work</MotionLink>
   <header className="grid gap-10 pb-16 pt-14 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
    <div><Eyebrow>01 / Product engineering · AI systems</Eyebrow><h1 className="mt-5 max-w-xl font-display text-5xl leading-[.98] tracking-[-.065em] text-white sm:text-6xl">Devo SOAR<br/><span className="text-cyan">AI Copilot.</span></h1><p className="mt-6 max-w-xl text-base leading-7 text-mist">A natural-language copilot that helps security analysts understand, configure and extend SOAR playbooks through an agentic tool-calling workflow.</p><div className="mt-7 flex flex-wrap gap-2">{stack.map(x=><span key={x} className="border border-line px-2.5 py-1.5 font-mono text-[10px] text-slate-300">{x}</span>)}</div><div className="mt-8 grid grid-cols-2 gap-4 border-t border-line pt-5"><div><p className="font-mono text-[9px] uppercase tracking-widest text-mist">My role</p><p className="mt-1 text-sm text-slate-100">End-to-end engineer</p></div><div><p className="font-mono text-[9px] uppercase tracking-widest text-mist">Product area</p><p className="mt-1 text-sm text-slate-100">SOAR playbook automation</p></div></div></div>
    <div className="relative"><div className="absolute -inset-4 rounded-full bg-cyan/5 blur-3xl"/><div className="relative"><WelcomeMock/></div><p className="mt-3 text-right font-mono text-[9px] text-slate-500">RECREATED PRODUCT UI · FICTIONAL WORKFLOW DATA</p></div>
   </header>
   <div className="grid gap-4 border-y border-line py-8 sm:grid-cols-3"><div><p className="font-mono text-[9px] uppercase tracking-widest text-cyan">01 / Understand</p><p className="mt-2 text-sm font-semibold">Analyse playbooks</p><p className="mt-1 text-xs leading-5 text-mist">Explain nodes, relationships and configuration.</p></div><div><p className="font-mono text-[9px] uppercase tracking-widest text-cyan">02 / Modify</p><p className="mt-2 text-sm font-semibold">Propose safe changes</p><p className="mt-1 text-xs leading-5 text-mist">Prepare node edits and request explicit approval.</p></div><div><p className="font-mono text-[9px] uppercase tracking-widest text-cyan">03 / Extend</p><p className="mt-2 text-sm font-semibold">Use platform tools</p><p className="mt-1 text-xs leading-5 text-mist">Discover catalog items and add workflow nodes.</p></div></div>

   <section className="py-16"><SectionHeading n="01" title="The problem" copy="SOAR playbooks are visual programs made up of integrations, operators and sub-workflows. Understanding or changing one can require analysts to inspect many node configurations and dependencies manually."/></section>
   <section className="grid gap-4 pb-16 md:grid-cols-3"><Feature icon={Workflow} title="Complex playbook context">A node's meaning depends on its place in the graph, its inputs and the outputs produced by upstream nodes.</Feature><Feature icon={Layers3} title="Dynamic node forms">Configuration forms expose different input types and can span multiple pages. Some fields depend on data produced by previously executed nodes.</Feature><Feature icon={Zap} title="Manual configuration work">Analysts need to find the right integration, understand its inputs and connect it correctly while preserving the playbook's existing behaviour.</Feature></section>

   <section className="border-t border-line py-16"><SectionHeading n="02" title="A copilot inside the workflow editor" copy="The assistant lived beside the playbook canvas, so analysts could ask questions and work with the current playbook without switching to a separate chat product."/></section>
   <section className="grid gap-4 pb-16 lg:grid-cols-[1.35fr_.65fr] lg:items-stretch"><div><AnalysisMock/><p className="mt-3 text-right font-mono text-[9px] text-slate-500">RECREATED UI · SYNTHETIC PLAYBOOK AND OUTPUTS</p></div><ScreenNotes stage="01 / Inspect" title="Understand before changing" items={["The analyst asks a question while the playbook remains visible.","The copilot retrieves graph and node context before explaining the flow.","The response separates observations and suggestions from actual edits."]}/></section>
   <section className="grid gap-4 pb-16 md:grid-cols-2"><Feature icon={Search} title="Context-aware analysis">The model could request the playbook's nodes, graph edges, node details and available output schemas. Node titles and descriptions helped explain each node's purpose.</Feature><Feature icon={Database} title="Execution-dependent data">Output schemas were not assumed to exist in advance. The relevant node needed to have run before its output schema or data could be retrieved.</Feature></section>

   <RequestWalkthrough/>

   <section className="border-t border-line py-16"><SectionHeading n="03" title="Agentic tool orchestration" copy="Rather than hard-coding a fixed sequence, I exposed platform operations as tools with descriptions and JSON input schemas. The model selected tools based on the user's request and the results it received."/></section>
   <Architecture/>
   <div className="my-8 grid gap-4 md:grid-cols-2"><div className="border border-line p-5"><Eyebrow>Tool-calling loop</Eyebrow><ol className="mt-4 space-y-3">{["Receive the user's message with conversation and playbook context.","Send the model the available tool definitions and input schemas.","Execute requested tool calls in the Scala backend; parallelise calls within a group.","Return tool results to the model so it can decide whether another call is needed.","Continue until the model returns its final response."].map((x,i)=><li key={x} className="flex gap-3 text-xs leading-5 text-mist"><span className="font-mono text-cyan">0{i+1}</span>{x}</li>)}</ol></div><div className="border border-line p-5"><Eyebrow>Representative tools</Eyebrow><div className="mt-4 space-y-2">{["get_playbook_nodes","get_playbook_graph","get_node_details","get_node_schema","get_node_output","search_catalog","add_node","edit_node"].map(x=><div key={x} className="flex items-center gap-2 border-b border-line pb-2 font-mono text-[10px] text-slate-300"><Code2 size={11} className="text-cyan"/>{x}</div>)}</div></div></div>
   <section className="grid gap-4 pb-16 lg:grid-cols-[1.35fr_.65fr] lg:items-stretch"><div><ToolDiscoveryMock/><p className="mt-3 text-right font-mono text-[9px] text-slate-500">RECREATED UI · ILLUSTRATIVE TOOL NAMES AND DATA</p></div><ScreenNotes stage="02 / Discover" title="Choose a platform operation" items={["Tool descriptions and input schemas tell the model what each operation can do.","The model selects a relevant lookup based on the analyst's request.","The backend executes the requested operation and returns its result to the model."]}/></section>

   <section className="border-t border-line py-16"><SectionHeading n="04" title="Changes with a human in control" copy="The model prepared proposed values, but the user remained in control of whether those changes were applied."/></section>
   <div className="grid gap-6 pb-16 lg:grid-cols-[.9fr_1.1fr] lg:items-center"><div className="space-y-4 text-sm leading-6 text-mist"><p>For node edits, the backend retrieved the node's form definition and relevant input hints. The model generated proposed values keyed by the form's input IDs.</p><p>The proposed values were stored server-side. The approval endpoint accepted the message ID and tool-call ID, then retrieved the original proposal rather than trusting values sent by the browser.</p><p>Approval applied the stored change; rejection did not. The endpoint then continued the conversation through the message flow so the assistant could report the outcome.</p><div className="flex items-start gap-2 border border-cyan/20 bg-cyan/5 p-3 text-xs leading-5 text-slate-300"><LockKeyhole size={15} className="mt-0.5 shrink-0 text-cyan"/> Operations ran using the user's existing session, so platform permissions remained in force.</div></div><div><ApprovalMock/><p className="mt-3 text-right font-mono text-[9px] text-slate-500">INTERACTIVE DEMO · APPROVE / REJECT CHANGES THE MOCK STATE ONLY</p></div></div>

   <section className="border-t border-line py-16"><SectionHeading n="05" title="Streaming the agent's work" copy="The chat used a fetch-based POST request with standard SSE framing and a custom application-level message format, allowing the UI to show tool activity and assistant responses in one stream."/></section>
   <div className="grid gap-5 pb-16 md:grid-cols-2"><div className="border border-line bg-panel/50 p-5"><Eyebrow>Stream lifecycle</Eyebrow><div className="mt-5 space-y-3">{[{a:"_tool_",b:"Tool-call payloads identify the requested operations."},{a:"Tool results",b:"Execution results are associated with their corresponding calls."},{a:"Text chunks",b:"Assistant text is rendered as it arrives."},{a:"_token_",b:"A final context-usage indicator updates the UI, e.g. 20k / 128k."},{a:"[DONE]",b:"Signals that the response stream is complete."}].map(x=><div key={x.a} className="flex gap-3 border-b border-line pb-3"><span className="min-w-[90px] font-mono text-[10px] text-cyan">{x.a}</span><p className="text-xs leading-5 text-mist">{x.b}</p></div>)}</div></div><div className="space-y-4"><div className="border border-line bg-panel/50 p-5"><Eyebrow>Context budgeting</Eyebrow><p className="mt-3 text-sm leading-6 text-mist">The context window was configured as a variable and budgeted across the system prompt, knowledge base, response allowance and conversation history. The backend trimmed history and tool payloads when needed; trimmed tools carried an instruction allowing the model to request the information again.</p></div><ContextIndicatorMock/><p className="text-[10px] leading-5 text-slate-500">Illustrative context indicator. The displayed values are example data, not a measured production session.</p></div></div>
   <section className="grid gap-4 pb-16 lg:grid-cols-[1.35fr_.65fr] lg:items-stretch"><div><ToolExecutionMock/><p className="mt-3 text-right font-mono text-[9px] text-slate-500">RECREATED UI · SYNTHETIC TOOL PAYLOAD</p></div><ScreenNotes stage="03 / Execute" title="Keep execution on the backend" items={["Structured arguments are passed to the backend tool handler.","The platform result or error is returned as a tool result.","The model uses that result to form its next step or final response."]}/></section>

   <section className="border-t border-line py-16"><SectionHeading n="06" title="Adding nodes to a playbook" copy="The copilot could also extend a workflow by searching the node catalog, collecting the required configuration and placing the selected node in relation to an existing node."/></section>
   <div className="grid gap-4 pb-16 md:grid-cols-3"><Feature icon={Search} title="Find a catalog node">Search the catalog using the user's natural-language request, then select an appropriate result.</Feature><Feature icon={Layers3} title="Complete its form">Fetch the node's form page by page, using input hints to interpret custom controls and dependencies.</Feature><Feature icon={GitBranch} title="Place and connect">Use the supplied parent node ID and coordinates when creating the node and connecting it into the workflow.</Feature></div>

   <section className="border-t border-line py-16"><SectionHeading n="07" title="Engineering decisions behind the copilot" copy="The difficult part was not just connecting a model. The copilot had to work with a structured workflow editor, interpret product-specific forms, and keep model-proposed actions within the platform's existing execution and permission boundaries."/></section>
   <div className="grid gap-4 pb-16 md:grid-cols-2">
    <div className="border border-line bg-panel/60 p-5">
     <Eyebrow>Challenge 01 / Dynamic forms</Eyebrow>
     <h3 className="mt-3 text-base font-semibold text-slate-100">Render product-specific inputs from metadata</h3>
     <p className="mt-3 text-sm leading-6 text-mist">A node form was fetched from the backend as a JSON Schema definition. I built a renderer that mapped each field's input type to the right React control, including custom SQL editors, multi-selects and Jinja-capable inputs.</p>
     <p className="mt-3 text-sm leading-6 text-mist">Input hints carried product-specific meaning beyond the visual control. For example, a select input with a node data type represented a reference to another node, with option values mapped to node IDs. Node titles and descriptions were also supplied as context.</p>
     <p className="mt-3 border-t border-line pt-3 text-xs leading-5 text-cyan">Validation covered required fields and data types such as strings, booleans, node IDs and parent-node output columns.</p>
    </div>
    <div className="border border-line bg-panel/60 p-5">
     <Eyebrow>Challenge 02 / Workflow context</Eyebrow>
     <h3 className="mt-3 text-base font-semibold text-slate-100">Give the model useful context on demand</h3>
     <p className="mt-3 text-sm leading-6 text-mist">A workflow is a graph, not a flat list. I exposed tools to retrieve nodes, edges, individual node details and output schemas so the model could inspect the relevant parts of the playbook as the task required.</p>
     <p className="mt-3 text-sm leading-6 text-mist">Output information depended on upstream execution, so the model had to request available outputs rather than assume every schema or value was already present.</p>
     <p className="mt-3 border-t border-line pt-3 text-xs leading-5 text-cyan">Context budgeting also required trimming conversation history and tool payloads while allowing the model to request omitted information again.</p>
    </div>
    <div className="border border-line bg-panel/60 p-5">
     <Eyebrow>Challenge 03 / Tool orchestration</Eyebrow>
     <h3 className="mt-3 text-base font-semibold text-slate-100">Keep model decisions separate from execution</h3>
     <p className="mt-3 text-sm leading-6 text-mist">The model selected tools and produced structured arguments; the Scala backend remained responsible for executing those operations against the SOAR platform. Results were associated with their tool calls and returned to the model for the next step.</p>
     <p className="mt-3 text-sm leading-6 text-mist">When a tool failed, its error was returned as a tool result. This let the model explain the issue or choose another path, while the UI could still show the failed operation.</p>
     <p className="mt-3 border-t border-line pt-3 text-xs leading-5 text-cyan">This kept platform operations behind the backend instead of allowing the browser or model to execute them directly.</p>
    </div>
    <div className="border border-line bg-panel/60 p-5">
     <Eyebrow>Challenge 04 / Approval boundary</Eyebrow>
     <h3 className="mt-3 text-base font-semibold text-slate-100">Make proposed edits reviewable and controlled</h3>
     <p className="mt-3 text-sm leading-6 text-mist">For node edits, the backend stored the proposed values server-side. The approval endpoint used the message ID and tool-call ID to retrieve the original proposal, rather than accepting replacement values from the browser.</p>
     <p className="mt-3 text-sm leading-6 text-mist">Only an explicit approval applied the stored values. The operation continued through the analyst's existing authenticated session, preserving the platform's permission checks.</p>
     <p className="mt-3 border-t border-line pt-3 text-xs leading-5 text-cyan">The model could prepare a change; the analyst decided whether it was applied.</p>
    </div>
   </div>

   <section className="border-t border-line py-16"><SectionHeading n="08" title="Model evaluation and iteration" copy="I compared candidate models using repeatable prompts, Python evaluation scripts and UI testing, looking at tool use, instruction following and the quality of playbook analysis."/></section>
   <div className="grid gap-4 pb-16 md:grid-cols-2"><div className="border border-line p-5"><Eyebrow>Models evaluated</Eyebrow><ul className="mt-4 space-y-2 text-sm text-slate-200">{["Gemma 4","Qwen 3 variants","Muse-Glimmer","GPT-OSS"].map(x=><li key={x} className="flex items-center gap-2"><Check size={13} className="text-cyan"/>{x}</li>)}</ul><p className="mt-4 text-xs leading-5 text-mist">Gemma 4 was selected as the final model. Muse-Glimmer performed strongly on analysis and instruction following but required too many resources for the intended deployment.</p></div><div className="border border-line p-5"><Eyebrow>LoRA experiment · Not shipped</Eyebrow><p className="mt-4 text-sm leading-6 text-mist">I also tested a LoRA fine-tuning experiment with roughly 100 examples and 500 training steps. The resulting model showed degraded grammar and occasionally stopped mid-response, so the fine-tuned version was not deployed.</p><p className="mt-3 text-xs text-slate-500">An evaluated experiment, not a production capability.</p></div></div>

   <section className="border-t border-line py-16"><SectionHeading n="09" title="Engineering considerations" copy="The implementation had to fit an existing multi-tenant SOAR platform while keeping each analyst's data and permissions scoped to their tenant and session."/></section>
   <div className="grid gap-4 pb-16 sm:grid-cols-2"><Feature icon={Layers3} title="Shared service deployment">The copilot backend ran in a separate Kubernetes namespace. A shared deployment avoided the cost of running a separate copilot service for each SOAR tenant.</Feature><Feature icon={LockKeyhole} title="Tenant-scoped persistence">Chat and message data were stored in each tenant's PostgreSQL schema.</Feature><Feature icon={ShieldCheck} title="Existing permissions">Actions used the analyst's authenticated session and existing platform permissions; the copilot did not bypass access checks.</Feature><Feature icon={Activity} title="Graceful tool failures">Tool errors were returned to the model as tool results, allowing it to explain the failure or try another approach. Failed calls were also visible in the UI.</Feature></div>

   <section className="border-t border-line py-16"><SectionHeading n="10" title="What I built" copy="I owned the end-to-end implementation across the frontend experience, backend orchestration and model integration."/></section>
   <div className="grid gap-3 pb-16 md:grid-cols-2"><div className="border border-line p-5"><Eyebrow>Frontend</Eyebrow><ul className="mt-4 space-y-2 text-sm leading-6 text-mist"><li>• Copilot chat and expanded conversation UI</li><li>• SSE stream parsing and tool activity display</li><li>• Dynamic node-form rendering and validation</li><li>• Proposed-change approval experience</li><li>• Context usage and conversation history display</li></ul></div><div className="border border-line p-5"><Eyebrow>Backend & AI integration</Eyebrow><ul className="mt-4 space-y-2 text-sm leading-6 text-mist"><li>• Scala tool orchestration and execution</li><li>• Ollama model client integration</li><li>• Tool definitions, schemas and error handling</li><li>• SSE infrastructure and stream lifecycle</li><li>• Approval/rejection APIs and server-side proposal storage</li></ul></div></div>

   <footer className="border-t border-line pt-8"><div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center"><div><Eyebrow>End of case study</Eyebrow><p className="mt-2 text-xl font-display tracking-tight text-white">From natural language to workflow actions.</p></div><MotionLink to="/#work" className="inline-flex items-center gap-2 border border-cyan/50 px-4 py-3 font-mono text-[10px] uppercase tracking-wider text-cyan transition-colors hover:bg-cyan hover:text-ink">Back to portfolio <ArrowRight size={13}/></MotionLink></div></footer>
  </div>
 </div>;
}
