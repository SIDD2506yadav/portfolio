import { useState } from "react";
import { useLocation } from "react-router";
import { sendChatMessages, type ChatMessage } from "./chatApi";

/** The conversation. A failed message can be retried and is never sent as a reply. */
export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  /** The reply being written, or null when there isn't one. */
  const [draft, setDraft] = useState<string | null>(null);
  const { pathname } = useLocation();
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function request(history: ChatMessage[]) {
    setMessages(history);
    setError(null);
    setIsSending(true);
    try {
      const reply = await sendChatMessages({
        messages: history,
        page: pathname,
        onText: setDraft,
      });
      setMessages([...history, reply]);
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Something went wrong. Try again.",
      );
    } finally {
      setDraft(null);
      setIsSending(false);
    }
  }

  function send(text: string) {
    const content = text.trim();
    if (content && !isSending)
      void request([...messages, { role: "user", content }]);
  }

  function retry() {
    if (!isSending) void request(messages);
  }

  return { messages, draft, isSending, error, send, retry };
}
