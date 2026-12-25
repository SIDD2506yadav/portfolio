import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { DemoFrame } from "./DemoFrame";
import { lanes, traceSteps } from "./requestTrace";

const LANE_HEIGHT = 84;
/** Where lines start and end inside a lane, leaving room for its name above. */
const LANE_ANCHOR = 56;

const anchorY = (lane: number) => lane * LANE_HEIGHT + LANE_ANCHOR;

/** A sequence diagram on its side: layers top to bottom, time left to right. */
export function RequestTraceDemo() {
  const [current, setCurrent] = useState(0);
  const step = traceSteps[current];
  const isLast = current === traceSteps.length - 1;

  return (
    <DemoFrame isFlush note="Press “Next step”, or pick any number.">
      <div
        className="relative bg-surface"
        style={{ height: lanes.length * LANE_HEIGHT }}
      >
        {lanes.map(({ name }, lane) => {
          const isInvolved = lane === step.from || lane === step.to;
          return (
            <div
              key={name}
              className={`absolute inset-x-0 border-outline/40 transition-colors duration-base ${lane > 0 ? "border-t" : ""} ${isInvolved ? "bg-canvas" : ""}`}
              style={{ top: lane * LANE_HEIGHT, height: LANE_HEIGHT }}
            ></div>
          );
        })}

        <ol className="absolute inset-y-0 left-2 right-2 flex md:left-52 md:right-5">
          {traceSteps.map(({ from, to, title }, index) => {
            const isCurrent = index === current;
            const isPast = index < current;
            const color = isCurrent
              ? "bg-accent"
              : isPast
                ? "bg-content"
                : "bg-outline/50";
            const goesDown = to > from;
            return (
              <li key={title} className="relative flex-1">
                <span
                  key={isCurrent ? "current" : "other"}
                  aria-hidden="true"
                  className={`absolute left-1/2 -ml-[1.5px] w-[3px] ${color} ${isCurrent ? "trace-line" : ""}`}
                  style={{
                    top: anchorY(Math.min(from, to)),
                    height: Math.abs(to - from) * LANE_HEIGHT,
                    transformOrigin: goesDown ? "top" : "bottom",
                  }}
                />
                <span
                  aria-hidden="true"
                  className={`absolute left-1/2 -ml-[7px] h-3.5 w-3.5 ${color}`}
                  style={{
                    top: anchorY(to) - (goesDown ? 13 : 1),
                    clipPath: goesDown
                      ? "polygon(0 0, 100% 0, 50% 100%)"
                      : "polygon(50% 0, 100% 100%, 0 100%)",
                  }}
                />
                <button
                  type="button"
                  aria-label={`Step ${index + 1}: ${title}`}
                  aria-current={isCurrent ? "step" : undefined}
                  onClick={() => setCurrent(index)}
                  className="group absolute inset-x-0 flex h-11 items-center justify-center"
                  style={{ top: anchorY(from) - 22 }}
                >
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full border border-outline text-sm font-semibold transition-colors duration-fast ${
                      isCurrent
                        ? "bg-accent text-on-accent"
                        : isPast
                          ? "bg-content text-canvas"
                          : "bg-surface text-content group-hover:bg-content group-hover:text-canvas"
                    }`}
                  >
                    {index + 1}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* Above the lines, so a line passing through a lane never crosses its name. */}
        {lanes.map(({ name, detail }, lane) => (
          <p
            key={name}
            className="pointer-events-none absolute left-3 rounded bg-surface px-1.5 py-0.5 leading-tight md:bg-transparent"
            style={{ top: lane * LANE_HEIGHT + 9 }}
          >
            <strong className="font-semibold">{name}</strong>
            <span className="mt-1 hidden text-sm text-muted md:block">
              {detail}
            </span>
          </p>
        ))}
      </div>

      <div className="bg-slab p-5 text-on-slab sm:p-7">
        <div aria-live="polite" className="min-h-[16.5rem] sm:min-h-[9.5rem]">
          <p className="text-slab-muted">
            {lanes[step.from].name} to {lanes[step.to].name.toLowerCase()}
          </p>
          <h3 className="mt-1 text-2xl font-semibold tracking-tight">
            {step.title}
          </h3>
          <p className="mt-2 max-w-2xl text-lg leading-relaxed">{step.text}</p>
          <p className="mt-3 break-words font-code text-sm text-slab-accent">
            {step.sample}
          </p>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Button
            variant="on-slab"
            disabled={current === 0}
            onClick={() => setCurrent(current - 1)}
            className="disabled:pointer-events-none disabled:opacity-40"
          >
            <ArrowLeft size={18} aria-hidden="true" /> Back
          </Button>
          <Button
            onClick={() => setCurrent(isLast ? 0 : current + 1)}
            className="hover:!bg-on-slab hover:!text-slab"
          >
            {isLast ? (
              <>
                <RotateCcw size={18} aria-hidden="true" /> Start again
              </>
            ) : (
              <>
                Next step <ArrowRight size={18} aria-hidden="true" />
              </>
            )}
          </Button>
          <span className="text-slab-muted">
            {current + 1} of {traceSteps.length}
          </span>
        </div>
      </div>
    </DemoFrame>
  );
}
