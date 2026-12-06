import { createHash } from 'node:crypto';

/**
 * Prevents concurrent double-clicks and rapid duplicate booking submissions
 * from sending duplicate emails to the admin inbox.
 */
export function createDuplicateGuard({
  ttlMs = 10 * 60 * 1000,
  nowFn = () => Date.now(),
} = {}) {
  const inFlight = new Set();
  const recent = new Map();

  function sweep(now) {
    for (const [fp, record] of recent) {
      if (record.expiresAt <= now) {
        recent.delete(fp);
      }
    }
  }

  function fingerprintFor(booking) {
    const rawKey = [
      (booking.email || '').toLowerCase(),
      booking.mobileDigits || '',
      (booking.propertyAddress || '').toLowerCase(),
      booking.preferredDate || '',
      booking.preferredTimeSlot || '',
    ].join('|');
    return createHash('sha256').update(rawKey).digest('hex');
  }

  return {
    acquire(booking) {
      const now = nowFn();
      sweep(now);

      const fingerprint = fingerprintFor(booking);
      if (inFlight.has(fingerprint)) {
        return { ok: false, reason: 'in_flight', fingerprint };
      }

      const existing = recent.get(fingerprint);
      if (existing && existing.expiresAt > now) {
        return {
          ok: false,
          reason: 'recent',
          fingerprint,
          existingBookingId: existing.bookingId,
        };
      }

      inFlight.add(fingerprint);
      return { ok: true, fingerprint };
    },

    markSent(fingerprint, bookingId) {
      recent.set(fingerprint, {
        bookingId,
        expiresAt: nowFn() + ttlMs,
      });
    },

    releaseInFlight(fingerprint) {
      inFlight.delete(fingerprint);
    },

    reset() {
      inFlight.clear();
      recent.clear();
    },
  };
}
