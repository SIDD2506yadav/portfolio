import type { ChatCompletionChunk } from "openai/resources/chat/completions";
import { describe, expect, it } from "vitest";
import { readReply, type ReplyEvent } from "./reply.js";

type Choice = ChatCompletionChunk["choices"][number];

const chunk = (
  delta: Choice["delta"],
  finish_reason: Choice["finish_reason"] = null,
) => ({ choices: [{ index: 0, delta, finish_reason }] }) as ChatCompletionChunk;

const call = (args: string, name?: string) =>
  chunk({ tool_calls: [{ index: 0, function: { name, arguments: args } }] });

async function read(...chunks: ChatCompletionChunk[]): Promise<ReplyEvent[]> {
  async function* stream() {
    yield* chunks;
  }
  const events: ReplyEvent[] = [];
  for await (const event of readReply(stream())) events.push(event);
  return events;
}

describe("readReply", () => {
  it("passes text on as it arrives", async () => {
    expect(
      await read(chunk({ content: "Hel" }), chunk({ content: "lo" }, "stop")),
    ).toEqual([
      { type: "text", text: "Hel" },
      { type: "text", text: "lo" },
      { type: "done" },
    ]);
  });

  it("puts a draft together from its pieces", async () => {
    expect(
      await read(
        call('{"message":"Ready to check.","subj', "draft_enquiry"),
        call('ect":"Gym\\nsite","summary":"I run a gym."}'),
        chunk({}, "tool_calls"),
      ),
    ).toEqual([
      { type: "text", text: "Ready to check." },
      {
        type: "enquiry",
        enquiry: { subject: "Gym site", summary: "I run a gym." },
      },
      { type: "done" },
    ]);
  });

  it.each([
    ["an empty reply", [chunk({ content: " " }, "stop")], 503],
    ["a cut-off reply", [chunk({ content: "Hel" }, "length")], 502],
    ["a broken draft", [call('{"message":', "draft_enquiry")], 503],
    ["an unknown tool", [call("{}", "delete_everything")], 503],
  ])("rejects %s", async (_, chunks, status) => {
    await expect(read(...chunks)).rejects.toMatchObject({ status });
  });
});
