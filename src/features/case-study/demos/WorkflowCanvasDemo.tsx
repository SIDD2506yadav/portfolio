import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { DemoFrame } from "./DemoFrame";
import { useNodeDrag } from "@/lib/useNodeDrag";
import { usePanZoom } from "@/lib/usePanZoom";

const BOUNDS = { width: 760, height: 350, nodeHeight: 52 };
const NODE_WIDTH = 150;

const steps = [
  { label: "New alert", x: 24, y: 24 },
  { label: "Look up address", x: 130, y: 124 },
  { label: "Open a case", x: 24, y: 224 },
  { label: "Ask an analyst", x: 180, y: 290 },
  { label: "Block address", x: 350, y: 224 },
  { label: "Tell the team", x: 350, y: 100 },
  { label: "Close the alert", x: 540, y: 160 },
].map((step) => ({ ...step, id: step.label, width: NODE_WIDTH }));

const STARTING_STEPS = 3;

/** Made with plain SVG and React. The original used JointJS. */
export function WorkflowCanvasDemo() {
  const [count, setCount] = useState(STARTING_STEPS);
  const { frameRef, view, zoomBy, resetView, panHandlers } = usePanZoom();
  const { positionOf, dragHandlers, resetPositions } = useNodeDrag(BOUNDS);
  const visible = steps.slice(0, count);

  function startOver() {
    setCount(STARTING_STEPS);
    resetView();
    resetPositions();
  }

  return (
    <DemoFrame
      isFlush
      note="Drag a step, or focus it and use the arrow keys. Drag the background to move around."
    >
      <div
        ref={frameRef}
        className="dot-grid h-[370px] cursor-grab touch-pan-y overflow-hidden active:cursor-grabbing"
        {...panHandlers}
      >
        <div
          className="relative h-full w-full origin-top-left"
          style={{
            transform: `translate(${view.x}px, ${view.y}px) scale(${view.zoom})`,
          }}
        >
          <svg
            aria-hidden="true"
            className="absolute inset-0 h-full w-full overflow-visible"
          >
            {visible.slice(1).map((step, index) => {
              const from = positionOf(visible[index]);
              const to = positionOf(step);
              const [x1, y1] = [
                from.x + NODE_WIDTH / 2,
                from.y + BOUNDS.nodeHeight / 2,
              ];
              const [x2, y2] = [
                to.x + NODE_WIDTH / 2,
                to.y + BOUNDS.nodeHeight / 2,
              ];
              const middle = (y1 + y2) / 2;
              return (
                <path
                  key={step.id}
                  d={`M${x1} ${y1}C${x1} ${middle} ${x2} ${middle} ${x2} ${y2}`}
                  className="fill-none stroke-outline"
                  strokeWidth={2.5}
                />
              );
            })}
          </svg>
          {visible.map((step, index) => {
            const { x, y } = positionOf(step);
            return (
              <button
                key={step.id}
                type="button"
                className={`absolute touch-none select-none rounded-control border border-outline font-semibold shadow-md ${
                  index === count - 1 && count > STARTING_STEPS
                    ? "bg-accent text-on-accent"
                    : "bg-surface text-content"
                }`}
                style={{
                  left: x,
                  top: y,
                  width: NODE_WIDTH,
                  height: BOUNDS.nodeHeight,
                }}
                {...dragHandlers(step)}
              >
                {step.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative flex flex-wrap gap-3 border-t border-outline/40 bg-surface p-4 sm:p-5">
        <Button
          disabled={count === steps.length}
          onClick={() => setCount(count + 1)}
          className="disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Plus size={18} aria-hidden="true" /> Add a step
        </Button>
        <Button
          variant="quiet"
          aria-label="Zoom out"
          onClick={() => zoomBy(1 / 1.25)}
        >
          <Minus size={18} aria-hidden="true" />
        </Button>
        <Button
          variant="quiet"
          aria-label="Zoom in"
          onClick={() => zoomBy(1.25)}
        >
          <Plus size={18} aria-hidden="true" />
        </Button>
        <Button variant="quiet" onClick={startOver}>
          Start over
        </Button>
      </div>
    </DemoFrame>
  );
}
