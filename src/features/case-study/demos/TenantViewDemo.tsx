import { motion } from "framer-motion";
import { useState } from "react";
import { DemoFrame } from "./DemoFrame";
import { ChoiceGroup } from "@/components/ui/ChoiceGroup";

type Viewer = "provider" | "Customer A" | "Customer B" | "Customer C";

const viewers = [
  { value: "provider", label: "The provider" },
  { value: "Customer A", label: "Customer A" },
  { value: "Customer B", label: "Customer B" },
  { value: "Customer C", label: "Customer C" },
] as const;

const alerts = [
  { customer: "Customer A", text: "Sign-in from a new country" },
  { customer: "Customer B", text: "Password guessing attempt" },
  { customer: "Customer C", text: "Unusual download volume" },
  { customer: "Customer A", text: "New admin account created" },
  { customer: "Customer B", text: "Blocked address tried again" },
];

export function TenantViewDemo() {
  const [viewer, setViewer] = useState<Viewer>("provider");
  const isProvider = viewer === "provider";
  const visibleCount = alerts.filter(
    ({ customer }) => isProvider || customer === viewer,
  ).length;

  return (
    <DemoFrame note="An illustration with invented customers and alerts. It doesn't show Devo's design.">
      <ChoiceGroup
        legend="Look at it as"
        name="tenant-viewer"
        options={viewers}
        value={viewer}
        onChange={setViewer}
      />
      <ul className="mt-6 space-y-2">
        {alerts.map(({ customer, text }) => {
          const isVisible = isProvider || customer === viewer;
          return (
            <motion.li
              key={text}
              initial={false}
              animate={{ opacity: isVisible ? 1 : 0.55 }}
              transition={{ duration: 0.25 }}
              className={`flex min-h-14 flex-wrap items-center justify-between gap-x-6 rounded-control border px-4 py-2 ${
                isVisible
                  ? "border-transparent bg-accent/15"
                  : "border-dashed border-outline/50"
              }`}
            >
              {isVisible ? (
                <>
                  <span className="font-semibold">{text}</span>
                  <span className="text-muted">{customer}</span>
                </>
              ) : (
                <span className="text-muted">Another customer's data</span>
              )}
            </motion.li>
          );
        })}
      </ul>
      <p aria-live="polite" className="mt-5 text-lg">
        {isProvider
          ? `The provider sees all ${alerts.length} alerts, across every customer.`
          : `${viewer} sees only its own ${visibleCount === 1 ? "alert" : `${visibleCount} alerts`}.`}
      </p>
    </DemoFrame>
  );
}
