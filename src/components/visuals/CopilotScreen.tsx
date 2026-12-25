import { AnimatePresence, motion } from "framer-motion";
import { Ban, BellRing, Check, RotateCcw, ScanSearch, X } from "lucide-react";
import "./visuals.css";

export type Decision = "waiting" | "approved" | "rejected";

const steps = [
  { name: "Warning comes in", icon: BellRing, colour: "rgb(190 56 0)" },
  { name: "Check who sent it", icon: ScanSearch, colour: "rgb(32 63 209)" },
  { name: "Block them", icon: Ban, colour: "rgb(22 24 28)" },
];
const NEW_STEP = steps[1].name;

const replies: Record<Decision, string> = {
  waiting: "I'd add a check before the block. Shall I go ahead?",
  approved: "Done. It now checks before it blocks anyone.",
  rejected: "No problem. I've left everything as it was.",
};

type CopilotScreenProps = {
  decision: Decision;
  onDecide?: (decision: Decision) => void;
};

/** A plain-language recreation of the copilot suggesting a change. */
export function CopilotScreen({ decision, onDecide }: CopilotScreenProps) {
  const visible = steps.filter(
    ({ name }) => name !== NEW_STEP || decision !== "rejected",
  );
  return (
    <div className="screen copilot">
      <ol className="copilot-flow">
        <AnimatePresence initial={false}>
          {visible.map(({ name, icon: Icon, colour }, index) => (
            <motion.li
              key={name}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.35, ease: [0.2, 0.9, 0.2, 1] }}
            >
              {index > 0 && (
                <span aria-hidden="true" className="copilot-link block" />
              )}
              <span
                className={`copilot-step ${name === NEW_STEP && decision === "waiting" ? "is-proposed" : ""}`}
              >
                <span
                  aria-hidden="true"
                  className="copilot-icon"
                  style={{ background: colour }}
                >
                  <Icon />
                </span>
                {name}
                {name === NEW_STEP && decision === "waiting" && (
                  <span className="sr-only"> (suggested)</span>
                )}
              </span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ol>
      <div className="copilot-chat">
        <p className="copilot-you">Don't block anyone we haven't checked.</p>
        <p className="copilot-reply" aria-live="polite">
          {replies[decision]}
        </p>
        <div className="copilot-actions">
          {decision === "waiting" ? (
            <>
              <button
                type="button"
                className="pill"
                onClick={() => onDecide?.("approved")}
              >
                <Check aria-hidden="true" /> Approve
              </button>
              <button
                type="button"
                className="pill is-quiet"
                onClick={() => onDecide?.("rejected")}
              >
                <X aria-hidden="true" /> Reject
              </button>
            </>
          ) : (
            <button
              type="button"
              className="pill is-quiet"
              onClick={() => onDecide?.("waiting")}
            >
              <RotateCcw aria-hidden="true" /> Ask again
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
