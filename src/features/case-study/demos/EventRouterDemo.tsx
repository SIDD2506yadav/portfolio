import { Send } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChoiceGroup } from "@/components/ui/ChoiceGroup";
import { DemoFrame } from "./DemoFrame";

const events = ["Product viewed", "Added to cart", "Order placed"];
const destinations = ["GA4", "CleverTap", "HubSpot"];

type Delivery = { id: number; event: string; to: string[] };

/** A small recreation of the settings that choose where a store's events go. */
export function EventRouterDemo() {
  const [event, setEvent] = useState(events[1]);
  const [enabled, setEnabled] = useState(["GA4", "HubSpot"]);
  const [delivery, setDelivery] = useState<Delivery | null>(null);

  function toggle(name: string) {
    setDelivery(null);
    setEnabled((current) =>
      current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name],
    );
  }

  return (
    <DemoFrame note="A small recreation with sample data. Nothing is sent anywhere.">
      <ChoiceGroup
        legend="When this happens in the store"
        name="store-event"
        options={events.map((name) => ({ value: name, label: name }))}
        value={event}
        onChange={(name) => {
          setEvent(name);
          setDelivery(null);
        }}
      />

      <fieldset className="mt-6">
        <legend className="font-semibold">Send it to</legend>
        <ul className="mt-3 space-y-2">
          {destinations.map((name, index) => {
            const isOn = enabled.includes(name);
            const isDelivered = delivery?.to.includes(name) ?? false;
            return (
              <li key={name}>
                <label className="relative flex min-h-14 cursor-pointer items-center gap-4 overflow-hidden rounded-control border border-outline bg-surface px-4 focus-ring">
                  {isDelivered && (
                    <span
                      key={delivery?.id}
                      aria-hidden="true"
                      className="event-fill absolute inset-0 bg-accent"
                      style={{ animationDelay: `${index * 140}ms` }}
                    />
                  )}
                  <input
                    type="checkbox"
                    role="switch"
                    checked={isOn}
                    onChange={() => toggle(name)}
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={`relative h-7 w-12 shrink-0 rounded-full border border-outline transition-colors duration-base ${isOn ? "bg-content" : "bg-canvas"}`}
                  >
                    <span
                      className={`absolute left-1 top-1 h-4 w-4 rounded-full transition-transform duration-base ${isOn ? "translate-x-5 bg-canvas" : "bg-content"}`}
                    />
                  </span>
                  <span
                    className={`relative font-semibold ${isDelivered ? "text-on-accent" : ""}`}
                  >
                    {name}
                  </span>
                  <span
                    className={`relative ml-auto ${isDelivered ? "text-on-accent" : "text-muted"}`}
                  >
                    {isDelivered ? "Received" : isOn ? "Ready" : "Off"}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </fieldset>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        <Button
          disabled={enabled.length === 0}
          onClick={() =>
            setDelivery({ id: (delivery?.id ?? 0) + 1, event, to: enabled })
          }
          className="shrink-0 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Send size={18} aria-hidden="true" /> Send event
        </Button>
        <p aria-live="polite" className="text-muted sm:min-h-[3rem]">
          {delivery
            ? `“${delivery.event}” arrived without a price. It was filled in from the cache, then sent on.`
            : enabled.length === 0
              ? "Switch on at least one destination."
              : "Choose where it goes, then send it."}
        </p>
      </div>
    </DemoFrame>
  );
}
