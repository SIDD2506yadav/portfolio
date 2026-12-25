import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { ChatInput } from "./ChatInput";
import { MessageList } from "./MessageList";
import { useChat } from "./useChat";

export type ChatPanelProps = { isOpen: boolean; onClose: () => void };

/**
 * Loaded by ChatLauncher the first time chat is opened, so nothing in this file
 * or its imports is part of the first download. It then stays mounted, which
 * keeps the conversation when the panel is closed.
 */
export default function ChatPanel({ isOpen, onClose }: ChatPanelProps) {
  const { messages, draft, isSending, error, send, retry } = useChat();
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  function sendAndRefocus(text: string) {
    send(text);
    // The suggestion that was clicked is about to disappear.
    inputRef.current?.focus();
  }

  return (
    <div
      role="dialog"
      aria-label="Chat with Siddhartha's AI assistant"
      onClick={(event) => {
        // On phones the panel covers the page that a link just opened.
        const link = (event.target as Element).closest('a[href^="/"]');
        if (link && window.matchMedia("(max-width: 639px)").matches) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") onClose();
      }}
      className={`chat-panel fixed inset-x-3 bottom-3 z-50 h-[min(620px,calc(100dvh-6rem))] flex-col overflow-hidden rounded-panel border border-outline/40 bg-surface shadow-2xl text-content sm:bottom-auto sm:left-auto sm:right-6 sm:top-20 sm:w-[420px] ${isOpen ? "flex" : "hidden"}`}
    >
      <div className="flex items-center justify-between border-b border-outline/40 py-2 pl-5 pr-2">
        <h2 className="text-lg font-semibold">Ask my assistant</h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close chat"
          className="flex h-11 w-11 items-center justify-center rounded-control transition-colors duration-fast hover:bg-content hover:text-canvas"
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>
      <MessageList
        messages={messages}
        draft={draft}
        isSending={isSending}
        error={error}
        onSend={sendAndRefocus}
        onRetry={retry}
      />
      <ChatInput inputRef={inputRef} isSending={isSending} onSend={send} />
    </div>
  );
}
