import { useState } from "react";
import { CopilotScreen, type Decision } from "./CopilotScreen";

/** The copilot screen, with working buttons. */
export function CopilotDemo() {
  const [decision, setDecision] = useState<Decision>("waiting");
  return (
    <div className="copilot-section">
      <CopilotScreen decision={decision} onDecide={setDecision} />
    </div>
  );
}
