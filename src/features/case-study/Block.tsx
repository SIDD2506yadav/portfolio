import type { CaseStudyBlock } from "@content/types.js";
import { demos } from "./demoRegistry";

type BlockOf<Kind extends CaseStudyBlock["kind"]> = Extract<
  CaseStudyBlock,
  { kind: Kind }
>;

export function Block({ block }: { block: CaseStudyBlock }) {
  switch (block.kind) {
    case "text":
      return <Text {...block} />;
    case "points":
      return <Points {...block} />;
    case "decisions":
      return <Decisions {...block} />;
    case "comparison":
      return <Comparison {...block} />;
    case "lists":
      return <Lists {...block} />;
    case "demo": {
      const Demo = demos[block.demo];
      return <Demo />;
    }
  }
}

function Text({ paragraphs }: BlockOf<"text">) {
  return (
    <div className="max-w-2xl space-y-4 text-xl leading-relaxed">
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}

function Points({ items }: BlockOf<"points">) {
  return (
    <dl
      className={`grid gap-4 ${items.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-2"}`}
    >
      {items.map(({ title, text }) => (
        <div key={title} className="tint rounded-panel p-6">
          <dt className="text-xl font-semibold tracking-tight">{title}</dt>
          <dd className="mt-2 leading-relaxed text-muted">{text}</dd>
        </div>
      ))}
    </dl>
  );
}

function Decisions({ items }: BlockOf<"decisions">) {
  return (
    <ul>
      {items.map(({ choice, insteadOf, because }) => (
        <li
          key={choice}
          className="grid gap-x-10 gap-y-3 border-t border-outline/40 py-8 md:grid-cols-2"
        >
          <div>
            <h3 className="text-2xl font-semibold leading-tight tracking-tight md:text-3xl">
              {choice}
            </h3>
            <p className="mt-2 text-muted">Instead of {insteadOf}.</p>
          </div>
          <p className="text-lg leading-relaxed">{because}</p>
        </li>
      ))}
    </ul>
  );
}

function Comparison({ items }: BlockOf<"comparison">) {
  return (
    <ul className="border-b border-outline/40">
      {items.map(({ name, verdict, text }, index) => (
        <li
          key={name}
          className="grid gap-x-8 gap-y-1 border-t border-outline/40 py-4 sm:grid-cols-[12rem_8rem_minmax(0,1fr)] sm:items-baseline"
        >
          <h3 className="text-lg font-semibold">{name}</h3>
          <p
            className={
              index === 0 ? "font-semibold text-accent-text" : "text-muted"
            }
          >
            {verdict}
          </p>
          {text && <p className="leading-relaxed text-muted">{text}</p>}
        </li>
      ))}
    </ul>
  );
}

function Lists({ groups }: BlockOf<"lists">) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {groups.map(({ title, items }) => (
        <div key={title} className="tint rounded-panel p-6">
          <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
          <ul className="mt-3 divide-y divide-outline/40">
            {items.map((item) => (
              <li key={item} className="py-2.5 leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
