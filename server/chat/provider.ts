import OpenAI from "openai";
import { enquiryTool } from "./enquiry.js";
import { withFallback } from "./fallback.js";
import type { ChatMessage } from "./messages.js";
import { buildSystemPrompt, reminder } from "./prompt.js";
import { readReply, type ReplyEvent } from "./reply.js";

/** Chosen with `npm run eval:chat`. The 20b model spoke as Siddhartha and mixed up projects. */
export const CHAT_MODEL = "openai/gpt-oss-120b";
/** Used only when the first has reached its limit, because an answer beats an error. */
const FALLBACK_MODEL = "openai/gpt-oss-20b";

/**
 * Always the same text and always sent first, so Groq can cache it. Cached
 * tokens cost half and don't count towards the limits.
 */
const systemPrompt = buildSystemPrompt();

let client: OpenAI | undefined;

/** Groq hosts the model behind an OpenAI-compatible API. */
function getClient(): OpenAI {
  client ??= new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: "https://api.groq.com/openai/v1",
    // withFallback decides when to try again.
    maxRetries: 0,
    timeout: 25_000,
  });
  return client;
}

type ReplyOptions = {
  messages: ChatMessage[];
  /** The page the visitor is on, already checked against the real ones. */
  page?: string;
  models?: readonly string[];
  /** Stops paying for a reply that nobody is waiting for. */
  signal?: AbortSignal;
};

export async function* streamReply({
  messages,
  page,
  models = [CHAT_MODEL, FALLBACK_MODEL],
  signal,
}: ReplyOptions): AsyncGenerator<ReplyEvent> {
  const chunks = await withFallback(models, (model) =>
    getClient().chat.completions.create(
      {
        model,
        reasoning_effort: "medium",
        temperature: 0.2,
        max_tokens: 1600,
        stream: true,
        tools: [enquiryTool],
        messages: [
          { role: "system", content: systemPrompt },
          ...messages.slice(0, -1),
          // Near the end, because everything before a change can stay cached.
          { role: "system", content: reminder(page) },
          ...messages.slice(-1),
        ],
      },
      { signal },
    ),
  );
  yield* readReply(chunks);
}
