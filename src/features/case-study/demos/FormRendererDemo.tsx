import { useState } from "react";
import type { ReactNode } from "react";
import { DemoFrame } from "./DemoFrame";

type FieldId = "title" | "notify" | "query" | "source";

const fields: { id: FieldId; schema: string[]; becomes: string }[] = [
  {
    id: "title",
    schema: ['"title": {', '  "type": "string",', '  "required": true', "}"],
    becomes: "Plain text, checked before saving.",
  },
  {
    id: "notify",
    schema: [
      '"notify": {',
      '  "type": "array",',
      '  "input": "multi-select"',
      "}",
    ],
    becomes: "Several choices at once.",
  },
  {
    id: "query",
    schema: ['"query": {', '  "type": "string",', '  "input": "sql"', "}"],
    becomes: "A code editor, because the string is SQL.",
  },
  {
    id: "source",
    schema: ['"source": {', '  "input": "select",', '  "data": "node"', "}"],
    becomes:
      "It looks like any select, but the hint says each option is another node.",
  },
];

const control =
  "mt-2 w-full rounded-control border border-outline bg-canvas px-3 text-content placeholder:text-muted";

const teams = ["Response team", "On-call analyst", "Manager"];

export function FormRendererDemo() {
  const [active, setActive] = useState<FieldId>("source");
  const [title, setTitle] = useState("");
  const [wasTouched, setWasTouched] = useState(false);
  const [notify, setNotify] = useState([teams[0]]);
  const isMissing = wasTouched && !title.trim();

  const controls: Record<FieldId, ReactNode> = {
    title: (
      <>
        <label className="font-semibold" htmlFor="demo-title">
          Case title
        </label>
        <input
          id="demo-title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          onBlur={() => setWasTouched(true)}
          aria-invalid={isMissing}
          aria-describedby="demo-title-error"
          placeholder="Suspicious address"
          className={`${control} h-12`}
        />
        <p id="demo-title-error" className="mt-1 min-h-6 text-accent-text">
          {isMissing && "Give the case a title."}
        </p>
      </>
    ),
    notify: (
      <fieldset>
        <legend className="font-semibold">Notify</legend>
        <div className="mt-1 flex flex-wrap gap-x-6">
          {teams.map((team) => (
            <label
              key={team}
              className="flex min-h-11 cursor-pointer items-center gap-2"
            >
              <input
                type="checkbox"
                checked={notify.includes(team)}
                onChange={() =>
                  setNotify((current) =>
                    current.includes(team)
                      ? current.filter((name) => name !== team)
                      : [...current, team],
                  )
                }
                className="h-5 w-5 accent-accent"
              />
              {team}
            </label>
          ))}
        </div>
      </fieldset>
    ),
    query: (
      <>
        <label className="font-semibold" htmlFor="demo-query">
          Query
        </label>
        <textarea
          id="demo-query"
          rows={2}
          spellCheck={false}
          defaultValue={
            "SELECT ip, COUNT(*) AS hits\nFROM alert_events GROUP BY ip;"
          }
          className={`${control} py-2 font-code text-sm leading-6`}
        />
      </>
    ),
    source: (
      <>
        <label className="font-semibold" htmlFor="demo-source">
          Use output from
        </label>
        <select id="demo-source" className={`${control} h-12`}>
          <option>Alert received</option>
          <option>Check reputation</option>
        </select>
      </>
    ),
  };

  return (
    <DemoFrame note="A recreation with a simplified schema. Pick a field on either side.">
      <div className="grid gap-5 xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="rounded-control bg-slab p-3 text-on-slab">
          <h3 className="px-3 pb-2 pt-1 font-semibold">
            What the backend sends
          </h3>
          <div className="grid gap-1 sm:grid-cols-2 xl:grid-cols-1">
            {fields.map(({ id, schema }) => (
              <button
                key={id}
                type="button"
                aria-pressed={id === active}
                onClick={() => setActive(id)}
                className={`rounded-control px-3 py-2 text-left transition-colors duration-fast ${
                  id === active
                    ? "bg-accent text-on-accent"
                    : "hover:bg-on-slab/10"
                }`}
              >
                <code className="whitespace-pre-wrap font-code text-sm leading-6">
                  {schema.join("\n")}
                </code>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-control border border-outline bg-surface p-3">
          <h3 className="px-3 pb-2 pt-1 font-semibold">
            What the analyst sees
          </h3>
          {fields.map(({ id, becomes }) => (
            <div
              key={id}
              onFocus={() => setActive(id)}
              onClick={() => setActive(id)}
              className={`rounded-control border-2 px-3 py-3 transition-colors duration-fast ${
                id === active ? "border-accent" : "border-transparent"
              }`}
            >
              {controls[id]}
              {id === active && <p className="mt-2 text-muted">{becomes}</p>}
            </div>
          ))}
        </div>
      </div>
    </DemoFrame>
  );
}
