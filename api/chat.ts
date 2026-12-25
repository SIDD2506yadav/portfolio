import type { VercelRequest, VercelResponse } from "@vercel/node";
import { parseMessages, parsePage } from "../server/chat/messages.js";
import { streamReply } from "../server/chat/provider.js";
import { isRateLimited } from "../server/chat/rateLimit.js";
import { ReplyError, type ReplyEvent } from "../server/chat/reply.js";

function getClientIp(req: VercelRequest): string {
  const header = req.headers["x-forwarded-for"];
  const forwardedFor = Array.isArray(header) ? header[0] : header;
  return (
    forwardedFor?.split(",")[0].trim() ||
    req.socket.remoteAddress ||
    "anonymous"
  );
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const fail = (status: number, error: string) =>
    res.status(status).json({ error });

  if (req.method !== "POST")
    return fail(405, "Method not allowed. Use POST /api/chat.");
  if (isRateLimited(getClientIp(req))) {
    return fail(
      429,
      "Rate limit reached. Please wait a minute before sending another message.",
    );
  }

  const parsed = parseMessages(req.body);
  if (!parsed.ok) return fail(400, parsed.error);

  const visitorLeft = new AbortController();
  res.on("close", () => visitorLeft.abort());

  try {
    const events = streamReply({
      messages: parsed.messages,
      page: parsePage(req.body),
      signal: visitorLeft.signal,
    });
    for await (const event of events) {
      // Waiting for the first event means early failures still get a real status.
      if (!res.headersSent)
        res.writeHead(200, {
          "Content-Type": "application/x-ndjson; charset=utf-8",
          "Cache-Control": "no-store",
        });
      send(res, event);
    }
    return res.end();
  } catch (error: unknown) {
    if (visitorLeft.signal.aborted) return;
    console.error("Chat request failed:", error);
    const status = toStatus(error);
    if (!res.headersSent) return fail(status, "The assistant is unavailable.");
    send(res, { type: "error", status });
    return res.end();
  }
}

function send(res: VercelResponse, event: ReplyEvent) {
  res.write(`${JSON.stringify(event)}\n`);
}

function toStatus(error: unknown): number {
  if (error instanceof ReplyError) return error.status;
  // The AI service being busy or down isn't the visitor's fault, so not a 429.
  const status = Number((error as { status?: unknown } | null)?.status);
  return [429, 500, 502, 503].includes(status) ? 503 : 500;
}
