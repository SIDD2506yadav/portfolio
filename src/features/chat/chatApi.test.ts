import { afterEach, describe, expect, it, vi } from "vitest";
import { sendChatMessages } from "./chatApi";

const ask = (onText = (_: string) => {}) =>
  sendChatMessages({
    messages: [{ role: "user", content: "Hi" }],
    page: "/",
    onText,
  });
const respondWith = (body: string, status = 200) =>
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response(body, { status })),
  );

afterEach(() => vi.unstubAllGlobals());

describe("sendChatMessages", () => {
  it("shows the reply as it arrives, even when events and letters are split", async () => {
    const bytes = new TextEncoder().encode(
      '{"type":"text","text":"Olá"}\n{"type":"text","text":" there"}\n{"type":"enquiry","enquiry":{"subject":"A shop","summary":"I need a shop."}}\n{"type":"done"}\n',
    );
    vi.stubGlobal(
      "fetch",
      vi.fn(
        async () =>
          new Response(
            new ReadableStream({
              start(controller) {
                for (const byte of bytes)
                  controller.enqueue(new Uint8Array([byte]));
                controller.close();
              },
            }),
          ),
      ),
    );
    const seen: string[] = [];
    await expect(ask((text) => seen.push(text))).resolves.toEqual({
      role: "assistant",
      content: "Olá there",
      enquiry: { subject: "A shop", summary: "I need a shop." },
    });
    expect(seen).toEqual(["Olá", "Olá there"]);
  });

  it("doesn't pass off half a reply as finished", async () => {
    respondWith('{"type":"text","text":"Half"}\n');
    await expect(ask()).rejects.toThrow("Check your connection");
    respondWith(
      '{"type":"text","text":"Half"}\n{"type":"error","status":502}\n',
    );
    await expect(ask()).rejects.toThrow("too long to finish");
  });

  it("explains the rate limit even when the firewall's reply isn't JSON", async () => {
    respondWith("<html>Too Many Requests</html>", 429);
    await expect(ask()).rejects.toThrow("a lot of questions");
  });

  it.each([
    ["<html></html>", 200],
    ["{}", 200],
    ['{"error":"stack trace"}', 500],
  ])("hides technical details for %s with status %i", async (body, status) => {
    respondWith(body, status);
    await expect(ask()).rejects.toThrow("isn't available right now");
  });

  it("explains a lost connection", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockRejectedValue(new TypeError("Failed to fetch")),
    );
    await expect(ask()).rejects.toThrow("Check your connection");
  });
});
