import { Check, RotateCcw, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { DemoFrame } from "./DemoFrame";

type Decision = "waiting" | "approved" | "rejected";

const lines = [
  { code: "SELECT ip," },
  { code: "       COUNT(*) AS hits," },
  { code: "       MAX(event_time) AS latest_event", isNew: true },
  { code: "FROM alert_events" },
  { code: "WHERE ip = '{{ input.ip }}'" },
  { code: "GROUP BY ip;" },
];

const outcomes: Record<Decision, { title: string; text: string }> = {
  waiting: {
    title: "Waiting for you",
    text: "The proposal is stored on the server. The playbook still runs the old query.",
  },
  approved: {
    title: "Applied",
    text: "The server looked up the proposal by those IDs and applied the values it had stored.",
  },
  rejected: {
    title: "Rejected",
    text: "The stored proposal was never applied. The playbook hasn't changed.",
  },
};

export function QueryApprovalDemo() {
  const [decision, setDecision] = useState<Decision>("waiting");
  const outcome = outcomes[decision];

  return (
    <DemoFrame note="A recreation with sample data.">
      <div className="grid gap-5 xl:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
        <div className="overflow-hidden rounded-control border border-outline bg-surface">
          <h3 className="border-b border-outline/40 px-4 py-3 font-semibold">
            Proposed query
          </h3>
          <pre
            tabIndex={0}
            role="region"
            aria-label="Proposed query"
            className="overflow-x-auto py-3 font-code text-sm leading-7"
          >
            {lines.map(({ code, isNew }) => (
              <span
                key={code}
                className={`block min-w-max px-4 transition-colors duration-base ${
                  !isNew
                    ? ""
                    : decision === "rejected"
                      ? "text-muted line-through"
                      : "bg-accent text-on-accent"
                }`}
              >
                <span className="select-none">{isNew ? "+ " : "  "}</span>
                {code}
              </span>
            ))}
          </pre>
        </div>

        <div className="flex flex-col rounded-control bg-slab p-5 text-on-slab">
          <div aria-live="polite" className="xl:min-h-[7.5rem]">
            <h3 className="text-2xl font-semibold tracking-tight">
              {outcome.title}
            </h3>
            <p className="mt-2 leading-relaxed">{outcome.text}</p>
            {decision !== "waiting" && (
              <p className="mt-3 break-words font-code text-sm text-slab-accent">
                Browser sent: {decision}, message 42, tool call 7
              </p>
            )}
          </div>
          <div className="mt-auto flex flex-wrap gap-3 pt-5">
            {decision === "waiting" ? (
              <>
                <Button
                  onClick={() => setDecision("approved")}
                  className="hover:!bg-on-slab hover:!text-slab"
                >
                  <Check size={18} aria-hidden="true" /> Approve
                </Button>
                <Button
                  variant="on-slab"
                  onClick={() => setDecision("rejected")}
                >
                  <X size={18} aria-hidden="true" /> Reject
                </Button>
              </>
            ) : (
              <Button variant="on-slab" onClick={() => setDecision("waiting")}>
                <RotateCcw size={18} aria-hidden="true" /> Review again
              </Button>
            )}
          </div>
        </div>
      </div>
    </DemoFrame>
  );
}
