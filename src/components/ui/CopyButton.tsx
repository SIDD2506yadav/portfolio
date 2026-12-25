import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { buttonStyles } from "./button";

type CopyButtonProps = { text: string; label: string; size?: "md" | "lg" };

export function CopyButton({ text, label, size = "lg" }: CopyButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
      window.setTimeout(() => setStatus("idle"), 2000);
    } catch {
      setStatus("failed");
    }
  }

  // If copying is blocked, show the text so it can be copied by hand.
  if (status === "failed")
    return <p className="select-all break-words py-3">{text}</p>;

  const Icon = status === "copied" ? Check : Copy;
  return (
    <button
      type="button"
      onClick={copy}
      className={buttonStyles("quiet", size)}
    >
      <Icon size={size === "md" ? 18 : 20} aria-hidden="true" />
      <span aria-live="polite">{status === "copied" ? "Copied" : label}</span>
    </button>
  );
}
