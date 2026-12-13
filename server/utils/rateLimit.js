/**
 * Extract normalized client IP address from request socket (or proxy headers if trusted).
 */
export function extractClientIp(req, { trustProxy = false } = {}) {
  let ip = req?.socket?.remoteAddress || 'unknown';
  if (trustProxy) {
    const headerIp =
      req?.headers?.['x-vercel-forwarded-for'] ||
      req?.headers?.['x-forwarded-for'] ||
      req?.headers?.['x-real-ip'];
    if (typeof headerIp === 'string' && headerIp.trim()) {
      ip = headerIp.split(',')[0].trim();
    }
  }
  return ip.replace(/^::ffff:/, '');
}

/**
 * Lightweight in-memory fixed-window rate limiter with lazy cleanup (no background timers).
 */
export function createRateLimiter({
  windowMs = 15 * 60 * 1000,
  maxRequests = 5,
  nowFn = () => Date.now(),
} = {}) {
  const buckets = new Map();

  function sweep(now) {
    for (const [key, record] of buckets) {
      if (record.resetAt <= now) {
        buckets.delete(key);
      }
    }
  }

  return {
    check(key) {
      const now = nowFn();
      if (buckets.size > 500) {
        sweep(now);
      }

      const existing = buckets.get(key);
      if (!existing || existing.resetAt <= now) {
        buckets.set(key, { count: 1, resetAt: now + windowMs });
        return {
          allowed: true,
          remaining: Math.max(0, maxRequests - 1),
          retryAfterSeconds: 0,
        };
      }

      if (existing.count >= maxRequests) {
        const retryAfterSeconds = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
        return {
          allowed: false,
          remaining: 0,
          retryAfterSeconds,
        };
      }

      existing.count += 1;
      return {
        allowed: true,
        remaining: Math.max(0, maxRequests - existing.count),
        retryAfterSeconds: 0,
      };
    },

    reset() {
      buckets.clear();
    },
  };
}
