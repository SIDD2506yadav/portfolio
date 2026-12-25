import { Loader2, MessageCircle } from "lucide-react";
import { useRef, useState } from "react";
import type { ComponentType } from "react";
import type { ChatPanelProps } from "./ChatPanel";

type LoadState = "idle" | "loading" | "failed";

/** The header button. It fetches the rest of the chat when first pressed. */
export function ChatLauncher() {
  const [Panel, setPanel] = useState<ComponentType<ChatPanelProps> | null>(
    null,
  );
  const [loadState, setLoadState] = useState<LoadState>("idle");
  const [isOpen, setIsOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  async function toggle() {
    if (Panel) {
      setIsOpen(!isOpen);
      return;
    }
    if (loadState === "loading") return;
    setLoadState("loading");
    try {
      // Not React.lazy: a failed download there would take the whole page down.
      const { default: LoadedPanel } = await import("./ChatPanel");
      setPanel(() => LoadedPanel);
      setIsOpen(true);
      setLoadState("idle");
    } catch {
      setLoadState("failed");
    }
  }

  const Icon = loadState === "loading" ? Loader2 : MessageCircle;

  return (
    <>
      <button
        ref={button}
        type="button"
        aria-label="Ask my assistant"
        aria-expanded={isOpen}
        aria-busy={loadState === "loading"}
        onClick={() => void toggle()}
        className="flex h-11 min-w-11 items-center justify-center gap-2 rounded-control font-medium transition-colors duration-fast hover:bg-content hover:text-canvas lg:px-3"
      >
        <Icon
          size={20}
          aria-hidden="true"
          className={loadState === "loading" ? "animate-spin" : undefined}
        />
        <span className="hidden lg:inline">Ask my assistant</span>
      </button>
      {loadState === "failed" && (
        <p
          role="alert"
          className="absolute inset-x-3 top-full mt-3 rounded-panel border border-outline bg-surface p-4 sm:left-auto sm:right-6 sm:w-80"
        >
          The chat didn't load. Check your connection and press the button
          again.
        </p>
      )}
      {Panel && (
        <Panel
          isOpen={isOpen}
          onClose={() => {
            setIsOpen(false);
            button.current?.focus();
          }}
        />
      )}
    </>
  );
}
