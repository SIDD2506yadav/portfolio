import type { ChatCompletionChunk } from "openai/resources/chat/completions";
import { parseEnquiry, type Enquiry } from "./enquiry.js";

/** What /api/chat sends back: one of these per line, as JSON. */
export type ReplyEvent =
  | { type: "text"; text: string }
  | { type: "enquiry"; enquiry: Enquiry }
  | { type: "error"; status: number }
  /** Without this, the connection dropped before the reply was finished. */
  | { type: "done" };

export class ReplyError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

/** Turns the model's stream into events, and throws if the reply can't be used. */
export async function* readReply(
  chunks: AsyncIterable<ChatCompletionChunk>,
): AsyncGenerator<ReplyEvent> {
  let hasText = false;
  let toolName = "";
  let toolArguments = "";
  let isTruncated = false;

  for await (const { choices } of chunks) {
    const choice = choices[0];
    if (!choice) continue;
    if (choice.finish_reason === "length") isTruncated = true;
    const text = choice.delta.content;
    if (text) {
      hasText ||= text.trim().length > 0;
      yield { type: "text", text };
    }
    // Only one draft is ever shown, so any further calls are ignored.
    for (const call of choice.delta.tool_calls ?? []) {
      if (call.index !== 0) continue;
      toolName += call.function?.name ?? "";
      toolArguments += call.function?.arguments ?? "";
    }
  }

  if (isTruncated)
    throw new ReplyError(502, "The reply reached the length limit.");
  if (toolName) {
    const draft = parseEnquiry(toolName, toolArguments);
    if (draft) {
      if (!hasText) yield { type: "text", text: draft.message };
      yield { type: "enquiry", enquiry: draft.enquiry };
    } else if (!hasText) {
      throw new ReplyError(503, "The model sent a draft that can't be shown.");
    }
  } else if (!hasText) {
    throw new ReplyError(503, "The model sent an empty reply.");
  }
  yield { type: "done" };
}
