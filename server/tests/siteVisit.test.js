import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { createServer as createNetServer } from 'node:net';
import { describe, it } from 'node:test';

import healthHandler from '../../api/health.js';
import siteVisitHandler from '../../api/site-visit.js';
import { createApiHandler, createApp } from '../index.js';
import { createDuplicateGuard } from '../utils/duplicateGuard.js';
import { escapeHtml, formatBookingEmail } from '../utils/emailTemplate.js';
import { getSmtpConfig } from '../utils/env.js';
import { createMailer } from '../utils/mailer.js';
import { createRateLimiter, extractClientIp } from '../utils/rateLimit.js';
import { addDaysIsoDate, getTodayIsoDate, validateSiteVisitPayload } from '../../src/utils/siteVisitValidation.js';
import { getTrainingFormUrl } from '../../src/data/config.js';

function makeValidPayload(overrides = {}) {
  const futureDate = addDaysIsoDate(getTodayIsoDate(), 3);
  return {
    fullName: 'Aarav Sundaram',
    mobileNumber: '+91 98765 43210',
    email: 'aarav.sundaram@example.com',
    whatsappNumber: '+91 98765 43210',
    propertyType: 'Apartment',
    propertyAddress: '42 Race Course Road, Near Thomas Park, Coimbatore',
    city: 'Coimbatore',
    pincode: '641018',
    interiorWorkTypes: ['Complete Home Interiors', 'Modular Kitchen'],
    propertySizeSqFt: '1650',
    bedrooms: '3 Bedrooms',
    budget: '₹10–15 Lakhs',
    preferredDate: futureDate,
    preferredTimeSlot: '10:00 AM – 11:30 AM',
    additionalMessage: 'Possession scheduled next month. Prefer warm minimalist wood tones.',
    website: '',
    ...overrides,
  };
}

async function startTestServer(appOptions = {}) {
  const app = createApp({
    allowedOrigins: ['http://localhost:5173'],
    logger: { info() {}, warn() {}, error() {} },
    ...appOptions,
  });

  await new Promise((resolve) => app.listen(0, '127.0.0.1', resolve));
  const address = app.address();
  const baseUrl = `http://127.0.0.1:${address.port}`;

  return {
    baseUrl,
    close: () => new Promise((resolve) => app.close(resolve)),
  };
}

describe('Site Visit Validation & Sanitization', () => {
  it('accepts valid payload and trims/normalizes fields', () => {
    const res = validateSiteVisitPayload(
      makeValidPayload({
        fullName: '  Priya   Nair  ',
        email: '  PRIYA.NAIR@Example.COM ',
        pincode: '641 001',
      }),
    );

    assert.equal(res.valid, true);
    assert.equal(res.isSpam, false);
    assert.equal(res.data.fullName, 'Priya Nair');
    assert.equal(res.data.email, 'priya.nair@example.com');
    assert.equal(res.data.pincode, '641001');
  });

  it('rejects missing required fields and invalid formats', () => {
    const res = validateSiteVisitPayload({
      fullName: 'A',
      mobileNumber: '12345',
      email: 'not-an-email',
      whatsappNumber: 'invalid-phone',
      propertyType: 'Castle',
      propertyAddress: '123',
      city: '1234',
      pincode: '012345',
      interiorWorkTypes: [],
      propertySizeSqFt: '10',
      bedrooms: '99 Bedrooms',
      budget: 'Free',
      preferredDate: '2026-02-30',
      preferredTimeSlot: 'Midnight',
    });

    assert.equal(res.valid, false);
    assert.ok(res.errors.fullName);
    assert.ok(res.errors.mobileNumber);
    assert.ok(res.errors.email);
    assert.ok(res.errors.whatsappNumber);
    assert.ok(res.errors.propertyType);
    assert.ok(res.errors.propertyAddress);
    assert.ok(res.errors.city);
    assert.ok(res.errors.pincode);
    assert.ok(res.errors.interiorWorkTypes);
    assert.ok(res.errors.propertySizeSqFt);
    assert.ok(res.errors.bedrooms);
    assert.ok(res.errors.budget);
    assert.ok(res.errors.preferredDate);
    assert.ok(res.errors.preferredTimeSlot);
  });

  it('rejects dates in the past and flags honeypot spam', () => {
    const pastRes = validateSiteVisitPayload(
      makeValidPayload({ preferredDate: '2020-05-01' }),
    );
    assert.equal(pastRes.valid, false);
    assert.ok(pastRes.errors.preferredDate);

    const spamRes = validateSiteVisitPayload(
      makeValidPayload({ website: 'https://spam-bot.example' }),
    );
    assert.equal(spamRes.valid, false);
    assert.equal(spamRes.isSpam, true);

    const dupWorkTypes = validateSiteVisitPayload(
      makeValidPayload({ interiorWorkTypes: ['Modular Kitchen', 'Modular Kitchen'] }),
    );
    assert.equal(dupWorkTypes.valid, true);
    assert.deepEqual(dupWorkTypes.data.interiorWorkTypes, ['Modular Kitchen']);
  });
});

describe('HTML Email Template & Escaping', () => {
  it('escapes HTML injection and formats subject and all booking sections', () => {
    const payload = makeValidPayload({
      fullName: 'Rohan <script>alert(1)</script>',
      additionalMessage: 'Need <img src=x onerror=alert(1)> inspection\nSecond line',
    });

    const email = formatBookingEmail({
      ...payload,
      mobileDigits: '919876543210',
      bookingId: 'ISQ-20261206-ABC123',
      submittedAt: '2026-12-06T12:00:00.000Z',
    });

    assert.equal(email.subject, 'New Site Visit Request – Rohan <script>alert(1)</script>');
    assert.equal(email.html.includes('<script>'), false);
    assert.equal(email.html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'), true);
    assert.equal(email.html.includes('ISQ-20261206-ABC123'), true);
    assert.equal(email.html.includes('Complete Home Interiors'), true);
    assert.equal(email.html.includes('Modular Kitchen'), true);
    assert.equal(email.html.includes('₹10–15 Lakhs'), true);
    assert.equal(email.html.includes('Second line'), true);
    assert.equal(email.text.includes('ISQ-20261206-ABC123'), true);
    assert.equal(escapeHtml(`"a" & 'b'`), '&quot;a&quot; &amp; &#39;b&#39;');
  });
});

describe('Environment Config & Security', () => {
  it('treats placeholder credentials as unconfigured', () => {
    const cfg = getSmtpConfig({
      SMTP_HOST: 'smtp.gmail.com',
      SMTP_PORT: '587',
      SMTP_EMAIL: 'your-gmail@gmail.com',
      SMTP_PASSWORD: 'your-gmail-app-password',
      ADMIN_EMAIL: 'your-receiving-email@gmail.com',
    });
    assert.equal(cfg.isConfigured, false);

    const readyCfg = getSmtpConfig({
      SMTP_HOST: 'smtp.gmail.com',
      SMTP_PORT: '587',
      SMTP_EMAIL: 'studio@gmail.com',
      SMTP_PASSWORD: 'abcd efgh ijkl mnop',
      ADMIN_EMAIL: 'admin@gmail.com',
    });
    assert.equal(readyCfg.isConfigured, true);
    assert.equal(readyCfg.secure, false);
  });
});

describe('Site Visit HTTP API Integration', () => {
  it('delivers valid booking, returns 201 with bookingId, and prevents duplicate submission', async () => {
    const sentEmails = [];
    const mailer = createMailer({
      getConfig: () =>
        getSmtpConfig({
          SMTP_HOST: 'smtp.gmail.com',
          SMTP_PORT: '587',
          SMTP_EMAIL: 'studio@gmail.com',
          SMTP_PASSWORD: 'secret-app-password',
          ADMIN_EMAIL: 'admin@gmail.com',
        }),
      transportFactory: () => ({
        async sendMail(mail) {
          sentEmails.push(mail);
          return { messageId: '<test-msg@gmail.com>' };
        },
      }),
    });

    const server = await startTestServer({
      mailer,
      rateLimiter: createRateLimiter({ maxRequests: 10 }),
      duplicateGuard: createDuplicateGuard({ ttlMs: 60_000 }),
    });

    try {
      const payload = makeValidPayload();
      const res1 = await fetch(`${server.baseUrl}/api/site-visit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      assert.equal(res1.status, 201);
      const body1 = await res1.json();
      assert.equal(body1.success, true);
      assert.match(body1.bookingId, /^ISQ-\d{8}-[0-9A-F]{6}$/);
      assert.equal(body1.booking.fullName, payload.fullName);
      assert.equal(JSON.stringify(body1).includes('secret-app-password'), false);
      assert.equal(JSON.stringify(body1).includes('admin@gmail.com'), false);

      assert.equal(sentEmails.length, 1);
      assert.equal(sentEmails[0].to, 'admin@gmail.com');
      assert.equal(sentEmails[0].replyTo, payload.email);
      assert.equal(sentEmails[0].subject, `New Site Visit Request – ${payload.fullName}`);

      // Immediate duplicate -> 409 Conflict, no second email
      const res2 = await fetch(`${server.baseUrl}/api/site-visit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      assert.equal(res2.status, 409);
      assert.equal(sentEmails.length, 1);
    } finally {
      await server.close();
    }
  });

  it('prevents concurrent double-click duplicate email delivery', async () => {
    let sentCount = 0;
    const mailer = createMailer({
      getConfig: () =>
        getSmtpConfig({
          SMTP_HOST: 'smtp.gmail.com',
          SMTP_PORT: '587',
          SMTP_EMAIL: 'studio@gmail.com',
          SMTP_PASSWORD: 'secret-app-password',
          ADMIN_EMAIL: 'admin@gmail.com',
        }),
      transportFactory: () => ({
        async sendMail() {
          await new Promise((r) => setTimeout(r, 80));
          sentCount += 1;
          return { messageId: '<concurrent@gmail.com>' };
        },
      }),
    });

    const server = await startTestServer({
      mailer,
      rateLimiter: createRateLimiter({ maxRequests: 10 }),
      duplicateGuard: createDuplicateGuard({ ttlMs: 60_000 }),
    });

    try {
      const payload = makeValidPayload();
      const reqOpts = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      };
      const [r1, r2] = await Promise.all([
        fetch(`${server.baseUrl}/api/site-visit`, reqOpts),
        fetch(`${server.baseUrl}/api/site-visit`, reqOpts),
      ]);

      const statuses = [r1.status, r2.status].sort((a, b) => a - b);
      assert.deepEqual(statuses, [201, 409]);
      assert.equal(sentCount, 1);
    } finally {
      await server.close();
    }
  });

  it('handles SMTP config missing and SMTP delivery errors safely without leaking credentials', async () => {
    const loggedEntries = [];
    const safeLogger = {
      info: (...a) => loggedEntries.push(a),
      warn: (...a) => loggedEntries.push(a),
      error: (...a) => loggedEntries.push(a),
    };

    // 1. Unconfigured SMTP -> 503
    const unconfiguredMailer = createMailer({
      getConfig: () => getSmtpConfig({}),
      logger: safeLogger,
    });
    const server1 = await startTestServer({ mailer: unconfiguredMailer, logger: safeLogger });
    try {
      const res = await fetch(`${server1.baseUrl}/api/site-visit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(makeValidPayload()),
      });
      assert.equal(res.status, 503);
      const data = await res.json();
      assert.equal(data.success, false);
    } finally {
      await server1.close();
    }

    // 2. SMTP failure -> 502, zero password leak, allows retry after failure
    let attempt = 0;
    const failingThenRecoveringMailer = createMailer({
      getConfig: () =>
        getSmtpConfig({
          SMTP_HOST: 'smtp.gmail.com',
          SMTP_PORT: '587',
          SMTP_EMAIL: 'studio@gmail.com',
          SMTP_PASSWORD: 'ultra-secret-password-999',
          ADMIN_EMAIL: 'admin@gmail.com',
        }),
      transportFactory: () => ({
        async sendMail() {
          attempt += 1;
          if (attempt === 1) {
            const err = new Error('Invalid login for ultra-secret-password-999');
            err.code = 'EAUTH';
            err.responseCode = 535;
            throw err;
          }
          return { messageId: '<recovered@gmail.com>' };
        },
      }),
      logger: safeLogger,
    });

    const server2 = await startTestServer({
      mailer: failingThenRecoveringMailer,
      logger: safeLogger,
      rateLimiter: createRateLimiter({ maxRequests: 10 }),
      duplicateGuard: createDuplicateGuard({ ttlMs: 60_000 }),
    });

    try {
      const payload = makeValidPayload();
      const failedRes = await fetch(`${server2.baseUrl}/api/site-visit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      assert.equal(failedRes.status, 502);
      const failedBodyText = await failedRes.text();
      assert.equal(failedBodyText.includes('ultra-secret-password-999'), false);
      assert.equal(failedBodyText.includes('EAUTH'), false);
      assert.equal(JSON.stringify(loggedEntries).includes('ultra-secret-password-999'), false);

      // Retry succeeds because failed delivery does not lock out duplicateGuard
      const retryRes = await fetch(`${server2.baseUrl}/api/site-visit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      assert.equal(retryRes.status, 201);
    } finally {
      await server2.close();
    }
  });

  it('enforces rate limiting, method checks, content-type, and payload bounds', async () => {
    const mailer = createMailer({
      getConfig: () =>
        getSmtpConfig({
          SMTP_HOST: 'smtp.gmail.com',
          SMTP_PORT: '587',
          SMTP_EMAIL: 'studio@gmail.com',
          SMTP_PASSWORD: 'secret-app-password',
          ADMIN_EMAIL: 'admin@gmail.com',
        }),
      transportFactory: () => ({
        async sendMail() {
          return { messageId: '<ok@gmail.com>' };
        },
      }),
    });

    const server = await startTestServer({
      mailer,
      rateLimiter: createRateLimiter({ windowMs: 60_000, maxRequests: 2 }),
      duplicateGuard: createDuplicateGuard({ ttlMs: 60_000 }),
    });

    try {
      const getRes = await fetch(`${server.baseUrl}/api/site-visit`);
      assert.equal(getRes.status, 405);

      const healthRes = await fetch(`${server.baseUrl}/api/health`);
      assert.equal(healthRes.status, 200);
      const healthBody = await healthRes.json();
      assert.equal(healthBody.mailConfigured, true);

      const badTypeRes = await fetch(`${server.baseUrl}/api/site-visit`, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain' },
        body: 'hello',
      });
      assert.equal(badTypeRes.status, 415);

      // Second counted request -> triggers 400 (malformed JSON), third -> 429 rate limited
      const badJsonRes = await fetch(`${server.baseUrl}/api/site-visit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: '{invalid-json',
      });
      assert.equal(badJsonRes.status, 400);

      const rateLimitedRes = await fetch(`${server.baseUrl}/api/site-visit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(makeValidPayload()),
      });
      assert.equal(rateLimitedRes.status, 429);
      assert.ok(rateLimitedRes.headers.get('retry-after'));
    } finally {
      await server.close();
    }
  });

  it('delivers end-to-end through real Nodemailer SMTP transport', async () => {
    // Minimal in-process SMTP sink to test real Nodemailer protocol flow without external calls
    let receivedData = '';
    const smtpSink = createNetServer((socket) => {
      socket.write('220 localhost ESMTP MockSMTP\r\n');
      let inData = false;
      let buffer = '';

      socket.on('data', (chunk) => {
        buffer += chunk.toString('utf8');
        if (inData) {
          const endIdx = buffer.indexOf('\r\n.\r\n');
          if (endIdx !== -1) {
            receivedData += buffer.slice(0, endIdx);
            buffer = buffer.slice(endIdx + 5);
            inData = false;
            socket.write('250 2.0.0 Ok: queued\r\n');
          }
          return;
        }

        const lines = buffer.split('\r\n');
        buffer = lines.pop() ?? '';
        for (const line of lines) {
          const upper = line.toUpperCase();
          if (upper.startsWith('EHLO') || upper.startsWith('HELO')) {
            socket.write('250-localhost\r\n250 AUTH PLAIN LOGIN\r\n');
          } else if (upper.startsWith('AUTH PLAIN')) {
            socket.write('235 2.7.0 Authentication successful\r\n');
          } else if (upper.startsWith('AUTH LOGIN')) {
            socket.write('334 VXNlcm5hbWU6\r\n');
          } else if (upper === 'C3R1ZGLVQGDTYWLSLMNVBQ==' || (!upper.startsWith('MAIL') && !upper.startsWith('RCPT') && !upper.startsWith('DATA') && !upper.startsWith('QUIT') && upper.length > 0 && !upper.includes(':'))) {
            // Simple AUTH LOGIN/PLAIN step tolerance
            if (line === 'c3R1ZGlvQGdtYWlsLmNvbQ==') {
              socket.write('334 UGFzc3dvcmQ6\r\n');
            } else {
              socket.write('235 2.7.0 Authentication successful\r\n');
            }
          } else if (upper.startsWith('MAIL FROM') || upper.startsWith('RCPT TO')) {
            socket.write('250 2.1.5 Ok\r\n');
          } else if (upper === 'DATA') {
            inData = true;
            socket.write('354 End data with <CR><LF>.<CR><LF>\r\n');
          } else if (upper === 'QUIT') {
            socket.end('221 2.0.0 Bye\r\n');
          } else {
            socket.write('250 Ok\r\n');
          }
        }
      });
    });

    await new Promise((resolve) => smtpSink.listen(0, '127.0.0.1', resolve));
    const smtpPort = smtpSink.address().port;

    const realNodemailer = createMailer({
      getConfig: () =>
        getSmtpConfig({
          SMTP_HOST: '127.0.0.1',
          SMTP_PORT: String(smtpPort),
          SMTP_EMAIL: 'studio@gmail.com',
          SMTP_PASSWORD: 'test-app-password',
          ADMIN_EMAIL: 'admin@gmail.com',
        }),
    });

    const server = await startTestServer({
      mailer: realNodemailer,
      rateLimiter: createRateLimiter({ maxRequests: 10 }),
      duplicateGuard: createDuplicateGuard({ ttlMs: 60_000 }),
    });

    try {
      const payload = makeValidPayload({ fullName: 'Meera Iyer' });
      const res = await fetch(`${server.baseUrl}/api/site-visit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      assert.equal(res.status, 201);
      const json = await res.json();
      assert.equal(json.success, true);
      assert.match(receivedData, /Subject: =\?UTF-8\?Q\?New_Site_Visit_Request_=E2=80=93_Meera/);
      assert.match(receivedData, /<strong>Meera Iyer<\/strong>/);
      assert.match(receivedData, /To: admin@gmail\.com/);
      assert.match(receivedData, /Reply-To: aarav\.sundaram@example\.com/);
      assert.match(receivedData, new RegExp(json.bookingId));
    } finally {
      await server.close();
      await new Promise((resolve) => smtpSink.close(resolve));
    }
  });
});

function createMockServerlessRes() {
  const headers = new Map();
  let statusCode = 200;
  let rawBody = '';
  let ended = false;

  return {
    setHeader(name, value) {
      headers.set(name.toLowerCase(), value);
    },
    writeHead(code, extraHeaders = {}) {
      statusCode = code;
      for (const [k, v] of Object.entries(extraHeaders)) {
        headers.set(k.toLowerCase(), v);
      }
    },
    end(chunk = '') {
      if (chunk) rawBody += String(chunk);
      ended = true;
    },
    get statusCode() {
      return statusCode;
    },
    get headers() {
      return headers;
    },
    get ended() {
      return ended;
    },
    json() {
      return rawBody ? JSON.parse(rawBody) : null;
    },
  };
}

describe('Vercel Serverless Runtime Compatibility', () => {
  it('supports pre-parsed req.body, thrown JSON getter errors, and already-ended streams', async () => {
    const sentEmails = [];
    const mailer = createMailer({
      getConfig: () =>
        getSmtpConfig({
          SMTP_HOST: 'smtp.gmail.com',
          SMTP_PORT: '587',
          SMTP_EMAIL: 'studio@gmail.com',
          SMTP_PASSWORD: 'secret-app-password',
          ADMIN_EMAIL: 'admin@gmail.com',
        }),
      transportFactory: () => ({
        async sendMail(mail) {
          sentEmails.push(mail);
          return { messageId: '<vercel-test@gmail.com>' };
        },
      }),
    });

    const apiHandler = createApiHandler({
      mailer,
      rateLimiter: createRateLimiter({ maxRequests: 1 }),
      duplicateGuard: createDuplicateGuard({ ttlMs: 60_000 }),
      trustProxy: true,
      logger: { info() {}, warn() {}, error() {} },
    });

    // 1. Pre-parsed object body on drained stream + proxy IP + same-host CORS
    const req1 = Object.assign(new EventEmitter(), {
      method: 'POST',
      url: '/api/site-visit',
      readableEnded: true,
      headers: {
        'content-type': 'application/json',
        host: 'isquarespaces-preview.vercel.app',
        origin: 'https://isquarespaces-preview.vercel.app',
        'x-vercel-forwarded-for': '203.0.113.10',
      },
      body: makeValidPayload(),
    });
    const res1 = createMockServerlessRes();
    await apiHandler(req1, res1, '/api/site-visit');
    assert.equal(res1.statusCode, 201);
    assert.equal(sentEmails.length, 1);
    assert.equal(res1.headers.get('access-control-allow-origin'), 'https://isquarespaces-preview.vercel.app');

    // 2. Different client IP via x-forwarded-for is not blocked by IP #1's rate limit
    const req2 = Object.assign(new EventEmitter(), {
      method: 'POST',
      url: '/api/site-visit',
      readableEnded: true,
      headers: {
        'content-type': 'application/json',
        'x-forwarded-for': '198.51.100.22, 10.0.0.1',
      },
      body: makeValidPayload({ email: 'second@example.com' }),
    });
    const res2 = createMockServerlessRes();
    await apiHandler(req2, res2, '/api/site-visit');
    assert.equal(res2.statusCode, 201);
    assert.equal(sentEmails.length, 2);

    // 3. Throwing Vercel req.body getter returns 400 rather than 500
    const badGetterReq = Object.assign(new EventEmitter(), {
      method: 'POST',
      url: '/api/site-visit',
      readableEnded: true,
      headers: {
        'content-type': 'application/json',
        'x-forwarded-for': '198.51.100.99',
      },
    });
    Object.defineProperty(badGetterReq, 'body', {
      enumerable: true,
      get() {
        throw new Error('Invalid JSON');
      },
    });
    const res3 = createMockServerlessRes();
    await apiHandler(badGetterReq, res3, '/api/site-visit');
    assert.equal(res3.statusCode, 400);

    // 4. Empty already-ended stream returns 400 immediately without hanging
    const emptyEndedReq = Object.assign(new EventEmitter(), {
      method: 'POST',
      url: '/api/site-visit',
      readableEnded: true,
      headers: {
        'content-type': 'application/json',
        'x-forwarded-for': '198.51.100.100',
      },
    });
    const res4 = createMockServerlessRes();
    await apiHandler(emptyEndedReq, res4, '/api/site-visit');
    assert.equal(res4.statusCode, 400);
  });

  it('exposes working Vercel entrypoints /api/health and /api/site-visit plus proxy IP extraction', async () => {
    const ip = extractClientIp(
      {
        headers: { 'x-forwarded-for': '::ffff:203.0.113.55, 10.0.0.2' },
        socket: {},
      },
      { trustProxy: true },
    );
    assert.equal(ip, '203.0.113.55');

    const healthReq = Object.assign(new EventEmitter(), {
      method: 'GET',
      url: '/api/health',
      headers: {},
    });
    const healthRes = createMockServerlessRes();
    await healthHandler(healthReq, healthRes);
    assert.equal(healthRes.statusCode, 200);
    assert.equal(healthRes.json().ok, true);

    const methodReq = Object.assign(new EventEmitter(), {
      method: 'GET',
      url: '/api/site-visit',
      headers: {},
    });
    const methodRes = createMockServerlessRes();
    await siteVisitHandler(methodReq, methodRes);
    assert.equal(methodRes.statusCode, 405);
  });
});

describe('Public Business & Training Configuration', () => {
  it('validates VITE_TRAINING_FORM_URL and safely falls back to null when missing or invalid', () => {
    assert.equal(getTrainingFormUrl(undefined), null);
    assert.equal(getTrainingFormUrl(''), null);
    assert.equal(getTrainingFormUrl('   '), null);
    assert.equal(getTrainingFormUrl('not-a-valid-url'), null);
    assert.equal(getTrainingFormUrl('javascript:alert(1)'), null);
    assert.equal(
      getTrainingFormUrl('  https://forms.gle/jysxr29q4xmNGHkc9  '),
      'https://forms.gle/jysxr29q4xmNGHkc9',
    );
  });
});
