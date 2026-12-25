import type { ChatCompletionTool } from "openai/resources/chat/completions";

/** A drafted email. The visitor reads it and sends it, or doesn't. */
export type Enquiry = { subject: string; summary: string };

const TOOL_NAME = "draft_enquiry";

/**
 * Includes what to say to the visitor, so a draft takes one request, not a
 * second one to talk about the result.
 */
export const enquiryTool: ChatCompletionTool = {
  type: "function",
  function: {
    name: TOOL_NAME,
    description:
      "Shows the visitor a draft email to Siddhartha about something they want built, with a button to send it from their own email. Nothing is sent by this.",
    parameters: {
      type: "object",
      properties: {
        message: {
          type: "string",
          description:
            "One or two sentences to the visitor, saying the draft is ready to check. Don't say anything was sent.",
        },
        subject: {
          type: "string",
          description: "Email subject, under 60 characters.",
        },
        summary: {
          type: "string",
          description:
            "The email body, written as the visitor in the first person and in plain text. Only what the visitor said: what they need, what exists already, timing. No greeting, sign-off, guesses or placeholders.",
        },
      },
      required: ["message", "subject", "summary"],
    },
  },
};

/** Checks what the model sent. Returns null if it can't be shown. */
export function parseEnquiry(
  name: string,
  json: string,
): { message: string; enquiry: Enquiry } | null {
  if (name !== TOOL_NAME) return null;
  try {
    const { message, subject, summary } = JSON.parse(json) as Record<
      string,
      unknown
    >;
    if (
      typeof message !== "string" ||
      typeof subject !== "string" ||
      typeof summary !== "string" ||
      !message.trim() ||
      !summary.trim()
    )
      return null;
    return {
      message: message.trim(),
      enquiry: {
        subject:
          subject.replace(/\s+/g, " ").trim().slice(0, 80) || "Project enquiry",
        // Long email links fail in some mail apps.
        summary: summary.trim().slice(0, 1200),
      },
    };
  } catch {
    return null;
  }
}
