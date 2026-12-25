import { useState } from "react";
import { DemoFrame } from "./DemoFrame";
import { ChoiceGroup } from "@/components/ui/ChoiceGroup";

type Mode = "before" | "after";

const modes = [
  { value: "before", label: "Before: one bundle" },
  { value: "after", label: "After: split up" },
] as const;

/** Each part is a number of equal blocks. Shared code is half of the total. */
const SHARED_BLOCKS = 12;
const pages = [
  { name: "Dashboard", blocks: 4 },
  { name: "Reports", blocks: 4 },
  { name: "Settings", blocks: 4 },
];

export function BundleSplitDemo() {
  const [mode, setMode] = useState<Mode>("before");
  const [opened, setOpened] = useState<string[]>([]);
  const isLoaded = (page: string) => mode === "before" || opened.includes(page);

  return (
    <DemoFrame note="An illustration with made-up pages. Each block stands for the same amount of code.">
      <ChoiceGroup
        legend="How the app loads"
        name="bundle-mode"
        options={modes}
        value={mode}
        onChange={(next) => {
          setMode(next);
          setOpened([]);
        }}
      />

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <CodePart name="Needed everywhere" blocks={SHARED_BLOCKS} isLoaded />
        <div className="space-y-4">
          {pages.map(({ name, blocks }) => (
            <CodePart
              key={name}
              name={name}
              blocks={blocks}
              isLoaded={isLoaded(name)}
              onOpen={
                mode === "after"
                  ? () => setOpened([...opened, name])
                  : undefined
              }
            />
          ))}
        </div>
      </div>

      <p
        aria-live="polite"
        className="mt-6 min-h-[3.5rem] text-lg leading-relaxed"
      >
        {mode === "before"
          ? "Everything downloads before the first page appears."
          : opened.length === 0
            ? "The first page needs half the code. Open another page to fetch the rest of it."
            : `${opened[opened.length - 1]} arrived when you opened it, and not before.`}
      </p>
    </DemoFrame>
  );
}

type CodePartProps = {
  name: string;
  blocks: number;
  isLoaded: boolean;
  onOpen?: () => void;
};

function CodePart({ name, blocks, isLoaded, onOpen }: CodePartProps) {
  return (
    <div>
      <div className="flex min-h-11 items-center justify-between gap-3">
        <h3 className="font-semibold">{name}</h3>
        {onOpen && !isLoaded && (
          <button
            type="button"
            onClick={onOpen}
            className="min-h-11 rounded-full border border-outline px-4 font-medium transition-colors duration-fast hover:bg-content hover:text-canvas"
          >
            Open<span className="sr-only"> {name}</span>
          </button>
        )}
      </div>
      <div aria-hidden="true" className="mt-1 grid grid-cols-4 gap-1.5">
        {Array.from({ length: blocks }, (_, index) => (
          <span
            key={index}
            className={`h-9 rounded-lg border transition-colors duration-slow ${
              isLoaded
                ? "border-transparent bg-accent"
                : "border-dashed border-outline/40 bg-surface"
            }`}
            style={{ transitionDelay: `${index * 40}ms` }}
          />
        ))}
      </div>
    </div>
  );
}
