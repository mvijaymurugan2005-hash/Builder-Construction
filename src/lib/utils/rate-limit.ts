/**
 * Lightweight in-memory sliding-window rate limiter for API routes.
 * Note: For multi-region high-traffic serverless deployments, pair with Redis/Upstash.
 */
interface RateLimitEntry {
  timestamps: number[];
}

const store = new Map<string, RateLimitEntry>();

export function checkRateLimit(
  key: string,
  maxRequests = 5,
  windowMs = 10 * 60 * 1000
): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const entry = store.get(key) ?? { timestamps: [] };

  // Keep only timestamps within the active window
  entry.timestamps = entry.timestamps.filter((ts) => now - ts < windowMs);

  if (entry.timestamps.length >= maxRequests) {
    const oldest = entry.timestamps[0];
    const retryAfterSeconds = Math.ceil((windowMs - (now - oldest)) / 1000);
    store.set(key, entry);
    return { allowed: false, retryAfterSeconds };
  }

  entry.timestamps.push(now);
  store.set(key, entry);

  // Prevent unbounded memory growth
  if (store.size > 5000) {
    const firstKey = store.keys().next().value;
    if (firstKey) store.delete(firstKey);
  }

  return { allowed: true, retryAfterSeconds: 0 };
}
