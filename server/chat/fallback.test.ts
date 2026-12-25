import { expect, it, vi } from "vitest";
import { withFallback } from "./fallback.js";

const limited = (seconds: number) =>
  Object.assign(new Error("Rate limited"), {
    status: 429,
    headers: new Headers({ "retry-after": String(seconds) }),
  });

async function run(...results: (Error | string)[]) {
  const asked: string[] = [];
  const wait = vi.fn(async () => {});
  const outcome = await withFallback(
    ["big", "small"],
    async (model) => {
      asked.push(model);
      const result = results.shift();
      if (result instanceof Error) throw result;
      return result;
    },
    wait,
  ).catch((error: Error) => error.message);
  return { asked, outcome, waits: wait.mock.calls.length };
}

it("waits briefly for the better model", async () => {
  expect(await run(limited(6), "ok")).toEqual({
    asked: ["big", "big"],
    outcome: "ok",
    waits: 1,
  });
});

it("moves on when the wait is long or didn't help", async () => {
  expect(await run(limited(900), "ok")).toMatchObject({
    asked: ["big", "small"],
    waits: 0,
  });
  expect(await run(limited(6), limited(6), "ok")).toMatchObject({
    asked: ["big", "big", "small"],
  });
});

it("gives up when both are limited, and at once for other errors", async () => {
  expect(await run(limited(900), limited(900))).toMatchObject({
    outcome: "Rate limited",
  });
  expect(await run(new Error("Bad key"))).toMatchObject({
    asked: ["big"],
    outcome: "Bad key",
  });
});
