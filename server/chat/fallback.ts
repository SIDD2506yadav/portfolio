const LONGEST_WAIT_SECONDS = 8;

const pause = (seconds: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, seconds * 1000));

/** Seconds to wait if this is a rate limit, or null for any other error. */
function rateLimitWait(error: unknown): number | null {
  const { status, headers } = (error ?? {}) as {
    status?: number;
    headers?: Headers;
  };
  if (status !== 429) return null;
  return Number(headers?.get("retry-after")) || Infinity;
}

/**
 * Tries each model in turn while the AI service is rate limiting. Each has its
 * own allowance, and one answer can use over half a minute's worth, so a
 * visitor's second question often meets the limit. A short wait for the better
 * model comes first.
 */
export async function withFallback<T>(
  models: readonly string[],
  request: (model: string) => Promise<T>,
  wait = pause,
): Promise<T> {
  let limit: unknown;
  for (const model of models) {
    for (let attempt = 0; attempt < 2; attempt += 1) {
      try {
        return await request(model);
      } catch (error) {
        const seconds = rateLimitWait(error);
        if (seconds === null) throw error;
        limit = error;
        if (attempt > 0 || seconds > LONGEST_WAIT_SECONDS) break;
        await wait(seconds);
      }
    }
  }
  throw limit;
}
