const MAX_REQUESTS = 5;
const WINDOW_MS = 60_000;

const requests = new Map<string, { count: number; startTime: number }>();

/**
 * Stops quick bursts, and is the only limit when running locally.
 *
 * It can't be relied on alone: each serverless instance keeps its own count.
 * The limit that holds across instances is a Vercel Firewall rule on /api/chat,
 * which allows 20 requests per address every 10 minutes and blocks the rest
 * before this code runs. The rule lives on the Vercel project, not in this
 * repo, because vercel.json has no rate limit setting. To see it, run:
 *
 *   vercel firewall rules list
 */
export function isRateLimited(ip: string, now = Date.now()): boolean {
  // Forget old addresses, so a long-lived instance doesn't collect them forever.
  for (const [address, { startTime }] of requests) {
    if (now - startTime >= WINDOW_MS) requests.delete(address);
  }

  const existing = requests.get(ip);
  if (!existing) {
    requests.set(ip, { count: 1, startTime: now });
    return false;
  }
  if (existing.count >= MAX_REQUESTS) return true;
  existing.count += 1;
  return false;
}
