import { randomBytes } from 'node:crypto';
import { getTodayIsoDate, validateSiteVisitPayload } from '../../src/utils/siteVisitValidation.js';
import { extractClientIp } from '../utils/rateLimit.js';
import { MailerConfigError, MailerDeliveryError } from '../utils/mailer.js';

const MAX_BODY_BYTES = 32 * 1024; // 32 KB limit per booking payload

class PayloadTooLargeError extends Error {}
class InvalidJsonError extends Error {}

export function sendJson(res, statusCode, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...extraHeaders,
  });
  res.end(body);
}

function readJsonBody(req, maxBytes = MAX_BODY_BYTES) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let totalBytes = 0;
    let settled = false;

    req.on('data', (chunk) => {
      if (settled) return;
      totalBytes += chunk.length;
      if (totalBytes > maxBytes) {
        settled = true;
        req.destroy();
        reject(new PayloadTooLargeError());
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      if (settled) return;
      settled = true;
      const raw = Buffer.concat(chunks).toString('utf8').trim();
      if (!raw) {
        reject(new InvalidJsonError('Request body cannot be empty.'));
        return;
      }
      try {
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          reject(new InvalidJsonError('Request body must be a JSON object.'));
          return;
        }
        resolve(parsed);
      } catch {
        reject(new InvalidJsonError('Malformed JSON payload.'));
      }
    });

    req.on('error', (err) => {
      if (settled) return;
      settled = true;
      reject(err);
    });
  });
}

export function generateBookingId(todayIso = getTodayIsoDate()) {
  const datePart = todayIso.replace(/-/g, '');
  const randomPart = randomBytes(3).toString('hex').toUpperCase();
  return `ISQ-${datePart}-${randomPart}`;
}

/**
 * Create the POST /api/site-visit route handler.
 */
export function createSiteVisitHandler({
  mailer,
  rateLimiter,
  duplicateGuard,
  trustProxy = false,
  logger = console,
}) {
  return async function handleSiteVisit(req, res) {
    if (req.method !== 'POST') {
      return sendJson(
        res,
        405,
        { success: false, message: 'Method not allowed. Use POST.' },
        { Allow: 'POST, OPTIONS' },
      );
    }

    const clientIp = extractClientIp(req, { trustProxy });
    const rateCheck = rateLimiter.check(clientIp);
    if (!rateCheck.allowed) {
      return sendJson(
        res,
        429,
        {
          success: false,
          message: 'Too many booking requests from this network. Please wait a few minutes and try again.',
        },
        { 'Retry-After': String(rateCheck.retryAfterSeconds) },
      );
    }

    const contentType = String(req.headers['content-type'] || '').toLowerCase();
    if (!contentType.includes('application/json')) {
      return sendJson(res, 415, {
        success: false,
        message: 'Content-Type must be application/json.',
      });
    }

    let body;
    try {
      body = await readJsonBody(req);
    } catch (err) {
      if (err instanceof PayloadTooLargeError) {
        return sendJson(res, 413, {
          success: false,
          message: 'Submitted form payload is too large.',
        });
      }
      if (err instanceof InvalidJsonError) {
        return sendJson(res, 400, {
          success: false,
          message: err.message,
        });
      }
      return sendJson(res, 400, {
        success: false,
        message: 'Unable to read booking payload.',
      });
    }

    const todayIso = getTodayIsoDate();
    const validation = validateSiteVisitPayload(body, { todayIso });

    if (validation.isSpam) {
      logger.warn('[site-visit] Blocked honeypot submission', { clientIp });
      return sendJson(res, 400, {
        success: false,
        message: 'Unable to process this request.',
      });
    }

    if (!validation.valid) {
      return sendJson(res, 400, {
        success: false,
        message: 'Please correct the highlighted fields and try again.',
        errors: validation.errors,
      });
    }

    const bookingData = validation.data;
    const dupCheck = duplicateGuard.acquire(bookingData);
    if (!dupCheck.ok) {
      const message =
        dupCheck.reason === 'in_flight'
          ? 'Your site visit request is already being processed. Please wait a moment.'
          : 'A site visit request with these exact details was just submitted. Please adjust your visit details if you need another booking.';
      return sendJson(res, 409, { success: false, message });
    }

    const bookingId = generateBookingId(todayIso);
    const submittedAt = new Date().toISOString();
    const fullBooking = {
      ...bookingData,
      bookingId,
      submittedAt,
    };

    try {
      await mailer.sendBookingEmail(fullBooking);
      duplicateGuard.markSent(dupCheck.fingerprint, bookingId);

      logger.info('[site-visit] Booking email delivered', { bookingId });

      return sendJson(res, 201, {
        success: true,
        bookingId,
        submittedAt,
        message: 'Your site visit request has been confirmed and sent to our design team.',
        booking: {
          fullName: fullBooking.fullName,
          email: fullBooking.email,
          mobileNumber: fullBooking.mobileNumber,
          propertyType: fullBooking.propertyType,
          city: fullBooking.city,
          interiorWorkTypes: fullBooking.interiorWorkTypes,
          budget: fullBooking.budget,
          preferredDate: fullBooking.preferredDate,
          preferredTimeSlot: fullBooking.preferredTimeSlot,
        },
      });
    } catch (err) {
      if (err instanceof MailerConfigError || err instanceof MailerDeliveryError) {
        return sendJson(res, err.statusCode, {
          success: false,
          message: err.message,
        });
      }

      logger.error('[site-visit] Unexpected server error', {
        bookingId,
        errorName: err?.name || 'Error',
      });
      return sendJson(res, 500, {
        success: false,
        message: 'An unexpected error occurred while processing your booking. Please try again shortly.',
      });
    } finally {
      duplicateGuard.releaseInFlight(dupCheck.fingerprint);
    }
  };
}
