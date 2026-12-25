import { ArrowUp } from "lucide-react";
import { useState } from "react";
import type { RefObject } from "react";

/** Matches the limit the server trims to. */
const MAX_LENGTH = 1500;

type ChatInputProps = {
  inputRef: RefObject<HTMLTextAreaElement | null>;
  isSending: boolean;
  onSend: (text: string) => void;
};

export function ChatInput({ inputRef, isSending, onSend }: ChatInputProps) {
  const [text, setText] = useState("");
  const canSend = text.trim().length > 0 && !isSending;

  function submit() {
    if (!canSend) return;
    onSend(text);
    setText("");
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
      className="flex items-end gap-2 border-t border-outline/40 p-3"
    >
      <textarea
        ref={inputRef}
        rows={1}
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={(event) => {
          // Shift+Enter adds a line. isComposing is true while an accent or
          // character is still being chosen, when Enter means "accept it".
          if (
            event.key !== "Enter" ||
            event.shiftKey ||
            event.nativeEvent.isComposing
          )
            return;
          event.preventDefault();
          submit();
        }}
        maxLength={MAX_LENGTH}
        placeholder="Ask, or describe your idea"
        aria-label="Your question"
        className="chat-input min-w-0 flex-1 resize-none rounded-3xl bg-content/5 px-5 py-3 text-base leading-6 text-content placeholder:text-muted"
      />
      <button
        type="submit"
        aria-disabled={!canSend}
        aria-label="Send"
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent transition-colors duration-fast hover:bg-content hover:text-canvas aria-disabled:pointer-events-none aria-disabled:opacity-50"
      >
        <ArrowUp size={20} aria-hidden="true" />
      </button>
    </form>
  );
}
