import { useState } from "react";
import { DemoFrame } from "./DemoFrame";

/** A made-up property, in thousands of dollars. */
const VALUE_TODAY = 400;
const SCALE_MAX = 700;

const money = (thousands: number) => `$${Math.round(thousands)}k`;

export function DealExplorerDemo() {
  const [cost, setCost] = useState(90);
  const [valueAfter, setValueAfter] = useState(580);
  const [share, setShare] = useState(40);
  const gain = valueAfter - VALUE_TODAY - cost;

  const bars = [
    {
      name: "Worth today, plus the renovation",
      base: VALUE_TODAY,
      extra: cost,
      color: "bg-muted",
    },
    { name: "Worth after", base: valueAfter, extra: 0, color: "bg-muted" },
  ];

  return (
    <DemoFrame note="A simplified recreation with a made-up property. It isn't Koflip's own calculation, or investment advice.">
      <div className="grid gap-x-12 gap-y-6 xl:grid-cols-2">
        <div className="space-y-3">
          <Slider
            label="Renovation cost"
            value={cost}
            min={20}
            max={200}
            step={5}
            format={money}
            onChange={setCost}
          />
          <Slider
            label="Expected value after"
            value={valueAfter}
            min={420}
            max={700}
            step={10}
            format={money}
            onChange={setValueAfter}
          />
          <Slider
            label="How much of it you back"
            value={share}
            min={5}
            max={100}
            step={5}
            format={(value) => `${value}%`}
            onChange={setShare}
          />
        </div>

        <div>
          <div className="space-y-5">
            {bars.map(({ name, base, extra, color }) => (
              <div key={name}>
                <p className="flex justify-between gap-4 font-semibold">
                  {name} <span>{money(base + extra)}</span>
                </p>
                <div
                  aria-hidden="true"
                  className="mt-2 flex h-10 overflow-hidden rounded-control border border-outline bg-surface"
                >
                  <div
                    className={`h-full transition-[width] duration-base ease-out ${color}`}
                    style={{ width: `${(base / SCALE_MAX) * 100}%` }}
                  />
                  <div
                    className="h-full bg-accent transition-[width] duration-base ease-out"
                    style={{ width: `${(extra / SCALE_MAX) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <p aria-live="polite" className="mt-6 text-lg leading-relaxed">
            {gain > 0
              ? `The value grows by ${money(gain)} more than the renovation costs. `
              : gain === 0
                ? "The renovation only just pays for itself. "
                : `The renovation costs ${money(-gain)} more than it adds. `}
            You'd put in {money((cost * share) / 100)}.
          </p>
        </div>
      </div>
    </DemoFrame>
  );
}

type SliderProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  format: (value: number) => string;
  onChange: (value: number) => void;
};

function Slider({ label, value, format, onChange, ...range }: SliderProps) {
  return (
    <label className="block">
      <span className="flex justify-between gap-4 font-semibold">
        {label} <span>{format(value)}</span>
      </span>
      <input
        type="range"
        value={value}
        aria-valuetext={format(value)}
        onChange={(event) => onChange(Number(event.target.value))}
        className="demo-range"
        {...range}
      />
    </label>
  );
}
