import { useState } from "react";
import { DemoFrame } from "./DemoFrame";

/** Sample sizes, in thousands of tokens. */
const WINDOW = 128;
const PER_MESSAGE = 4;
const fixedParts = [
  { name: "System prompt", size: 8, color: "bg-content" },
  { name: "Knowledge base", size: 24, color: "bg-muted" },
  { name: "Room for the reply", size: 16, color: "bg-outline/30" },
];
const historyLimit =
  WINDOW - fixedParts.reduce((total, { size }) => total + size, 0);
const maxKept = historyLimit / PER_MESSAGE;

export function ContextBudgetDemo() {
  const [messages, setMessages] = useState(8);
  const kept = Math.min(messages, maxKept);
  const trimmed = messages - kept;
  const parts = [
    ...fixedParts.slice(0, 2),
    { name: "Conversation", size: kept * PER_MESSAGE, color: "bg-accent" },
    fixedParts[2],
  ];

  return (
    <DemoFrame note="The sizes are made up to show how it behaves. They aren't production figures.">
      <label className="font-semibold" htmlFor="context-messages">
        Make the conversation longer
      </label>
      <input
        id="context-messages"
        type="range"
        min={2}
        max={36}
        value={messages}
        onChange={(event) => setMessages(Number(event.target.value))}
        aria-valuetext={`${messages} messages`}
        className="demo-range"
      />

      <div
        aria-hidden="true"
        className="mt-3 flex h-16 overflow-hidden rounded-control border border-outline bg-surface"
      >
        {parts.map(({ name, size, color }) => (
          <div
            key={name}
            className={`h-full transition-[width] duration-base ease-out ${color} ${name === "Room for the reply" ? "ml-auto" : ""}`}
            style={{ width: `${(size / WINDOW) * 100}%` }}
          />
        ))}
      </div>
      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
        {parts.map(({ name, color }) => (
          <li key={name} className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className={`h-4 w-4 rounded-sm border border-outline ${color}`}
            />
            {name}
          </li>
        ))}
      </ul>

      <p className="mt-5 min-h-[3.5rem] text-lg leading-relaxed">
        {trimmed === 0
          ? `All ${messages} messages fit.`
          : `The newest ${kept} messages stay. The oldest ${trimmed} ${trimmed === 1 ? "was" : "were"} trimmed, and the model can ask for trimmed tool results again.`}
      </p>
    </DemoFrame>
  );
}
