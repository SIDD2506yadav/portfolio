import type { Enquiry } from "../../../server/chat/enquiry.js";
import type { ReplyEvent } from "../../../server/chat/reply.js";

export type { Enquiry };
export type ChatMessage = {
  role: "user" | "assistant";
  content: string;
  enquiry?: Enquiry;
};

const TIMEOUT_MS = 45_000;

/**
 * What to tell the visitor. Chosen by status, not by the response body,
 * because Vercel's firewall sends its own 429 before our function runs.
 */
const messagesByStatus: Record<number, string> = {
  429: "That's a lot of questions in a short time. Wait a few minutes and try again, or email me.",
  502: "That answer got too long to finish. Try asking about one project or one role.",
};
const fallbackMessage =
  "The assistant isn't available right now. Try again, or email me.";

const connectionMessage =
  "I couldn't reach the assistant. Check your connection and try again.";

type ChatRequest = {
  messages: ChatMessage[];
  /** The page the visitor is on, so "this project" makes sense. */
  page: string;
  /** Called with the whole reply so far, each time more arrives. */
  onText: (text: string) => void;
};

/** Sends the conversation and returns the finished reply. Errors are safe to show. */
export async function sendChatMessages({
  messages,
  page,
  onText,
}: ChatRequest): Promise<ChatMessage> {
  let response: Response;
  try {
    response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        page,
        messages: messages.map(({ role, content }) => ({ role, content })),
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch {
    throw new Error(connectionMessage);
  }
  if (!response.ok || !response.body) throw errorFor(response.status);

  const reply: ChatMessage = { role: "assistant", content: "" };
  for await (const event of readEvents(response.body)) {
    if (event.type === "text") {
      reply.content += event.text;
      onText(reply.content);
    } else if (event.type === "enquiry") {
      reply.enquiry = event.enquiry;
    } else if (event.type === "error") {
      throw errorFor(event.status);
    } else if (event.type === "done" && reply.content.trim()) {
      return reply;
    }
  }
  throw new Error(reply.content ? connectionMessage : fallbackMessage);
}

const errorFor = (status: number) =>
  new Error(messagesByStatus[status] ?? fallbackMessage);

/** One JSON event per line. A line can arrive in several pieces. */
async function* readEvents(
  body: ReadableStream<Uint8Array>,
): AsyncGenerator<ReplyEvent> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let pending = "";
  while (true) {
    let chunk;
    try {
      chunk = await reader.read();
    } catch {
      throw new Error(connectionMessage);
    }
    pending += decoder.decode(chunk.value, { stream: !chunk.done });
    const lines = pending.split("\n");
    pending = chunk.done ? "" : (lines.pop() ?? "");
    for (const line of lines) {
      if (!line.trim()) continue;
      let event: ReplyEvent;
      try {
        event = JSON.parse(line) as ReplyEvent;
      } catch {
        throw new Error(fallbackMessage);
      }
      yield event;
    }
    if (chunk.done) return;
  }
}
