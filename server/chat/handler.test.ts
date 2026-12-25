import type { VercelRequest, VercelResponse } from "@vercel/node";
import { expect, it } from "vitest";
import handler from "../../api/chat.js";

/** Sends an invalid body, so a request that isn't limited stops at 400 and never reaches the AI. */
async function requestFrom(address: string): Promise<number> {
  let status = 0;
  const response = {
    status(code: number) {
      status = code;
      return response;
    },
    json: () => response,
  };
  const request = {
    method: "POST",
    headers: { "x-forwarded-for": address },
    body: {},
  };
  await handler(
    request as unknown as VercelRequest,
    response as unknown as VercelResponse,
  );
  return status;
}

it("limits one address without affecting another", async () => {
  const statuses: number[] = [];
  for (let i = 0; i < 6; i += 1)
    statuses.push(await requestFrom("203.0.113.1"));
  expect(statuses).toEqual([400, 400, 400, 400, 400, 429]);
  expect(await requestFrom("203.0.113.2")).toBe(400);
});
