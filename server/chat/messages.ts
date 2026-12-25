import { pagePaths } from "../../content/projects/index.js";

export type ChatMessage = { role: "user" | "assistant"; content: string };

/** The page the visitor is on, or undefined if it isn't one of the site's own. */
export function parsePage(body: unknown): string | undefined {
  const page = (body as { page?: unknown } | null | undefined)?.page;
  return pagePaths.find((path) => path === page);
}

export type ParsedMessages =
  { ok: true; messages: ChatMessage[] } | { ok: false; error: string };

/** Long enough to describe a project. ChatInput stops visitors at the same length. */
const MAX_QUESTION_LENGTH = 1500;
const MAX_REPLY_LENGTH = 3000;
/**
 * Characters of conversation sent with each request, newest first. Groq allows
 * 8,000 tokens a minute, and the prompt and the reply need most of that.
 */
const MAX_HISTORY_LENGTH = 6000;

function isChatMessage(value: unknown): value is ChatMessage {
  if (!value || typeof value !== "object") return false;
  const { role, content } = value as Record<string, unknown>;
  return (
    (role === "user" || role === "assistant") &&
    typeof content === "string" &&
    content.trim().length > 0
  );
}

/** Checks the request body and trims it to what the model is allowed to see. */
export function parseMessages(body: unknown): ParsedMessages {
  const incoming = (body as { messages?: unknown } | null | undefined)
    ?.messages;
  if (!Array.isArray(incoming)) {
    return {
      ok: false,
      error:
        'Invalid request body. Expected { "messages": [{ "role": "user" | "assistant", "content": string }] }.',
    };
  }
  if (incoming.length === 0 || !incoming.every(isChatMessage)) {
    return {
      ok: false,
      error:
        'Invalid messages. Each message must contain role ("user" or "assistant") and a non-empty string content.',
    };
  }

  if (incoming[incoming.length - 1].role !== "user") {
    return { ok: false, error: "The last message must be from the user." };
  }
  return { ok: true, messages: keepNewest(incoming) };
}

/** Whole messages from the end, for as long as they fit. */
function keepNewest(all: ChatMessage[]): ChatMessage[] {
  const kept: ChatMessage[] = [];
  let length = 0;
  for (const { role, content } of [...all].reverse()) {
    const limit = role === "user" ? MAX_QUESTION_LENGTH : MAX_REPLY_LENGTH;
    const message = { role, content: content.trim().slice(0, limit) };
    length += message.content.length;
    if (length > MAX_HISTORY_LENGTH) break;
    kept.unshift(message);
  }
  return kept;
}
