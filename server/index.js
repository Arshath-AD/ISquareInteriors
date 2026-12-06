import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';

import { loadEnv } from './utils/env.js';
import { createMailer } from './utils/mailer.js';
import { createRateLimiter } from './utils/rateLimit.js';
import { createDuplicateGuard } from './utils/duplicateGuard.js';
import { createSiteVisitHandler, sendJson } from './routes/siteVisit.js';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

function applySecurityHeaders(res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
}

function applyCorsHeaders(req, res, allowedOrigins) {
  const origin = req.headers.origin;
  if (!origin) return;
  if (allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }
}

function serveStaticIfAvailable(req, res, distDir) {
  const indexHtmlPath = resolve(distDir, 'index.html');
  if (!existsSync(indexHtmlPath)) {
    return false;
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return false;
  }

  const reqPath = (req.url || '/').split('?')[0];
  let decoded;
  try {
    decoded = decodeURIComponent(reqPath).replace(/^\/+/, '');
  } catch {
    return false;
  }
  const candidate = resolve(distDir, decoded || 'index.html');

  // Guard against directory traversal
  const distPrefix = distDir.endsWith(sep) ? distDir : `${distDir}${sep}`;
  const isInsideDist = candidate === distDir || candidate.startsWith(distPrefix);

  let filePath = indexHtmlPath;
  if (isInsideDist && decoded && existsSync(candidate) && statSync(candidate).isFile()) {
    filePath = candidate;
  }

  const ext = extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  res.writeHead(200, { 'Content-Type': contentType });
  if (req.method === 'HEAD') {
    res.end();
    return true;
  }
  res.end(readFileSync(filePath));
  return true;
}

/**
 * Build the reusable `/api/*` request handler shared by both the standalone Node
 * server and Vite's dev server middleware.
 */
export function createApiHandler({
  mailer = createMailer(),
  rateLimiter = createRateLimiter({ windowMs: 15 * 60 * 1000, maxRequests: 5 }),
  duplicateGuard = createDuplicateGuard({ ttlMs: 10 * 60 * 1000 }),
  allowedOrigins = (process.env.ALLOWED_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean),
  trustProxy = process.env.TRUST_PROXY === 'true',
  logger = console,
} = {}) {
  const handleSiteVisit = createSiteVisitHandler({
    mailer,
    rateLimiter,
    duplicateGuard,
    trustProxy,
    logger,
  });

  return async function handleApiRequest(req, res) {
    applySecurityHeaders(res);
    const pathname = (req.url || '/').split('?')[0];
    applyCorsHeaders(req, res, allowedOrigins);

    if (req.method === 'OPTIONS') {
      res.writeHead(204);
      res.end();
      return;
    }

    if (pathname === '/api/health') {
      if (req.method !== 'GET') {
        return sendJson(res, 405, { ok: false, message: 'Method not allowed.' });
      }
      return sendJson(res, 200, {
        ok: true,
        service: 'isquare-site-visit-api',
        mailConfigured: mailer.isConfigured(),
      });
    }

    if (pathname === '/api/site-visit') {
      return handleSiteVisit(req, res);
    }

    return sendJson(res, 404, { success: false, message: 'API route not found.' });
  };
}

/**
 * Build the HTTP server with injectable dependencies for clean automated testing.
 */
export function createApp({
  mailer = createMailer(),
  rateLimiter = createRateLimiter({ windowMs: 15 * 60 * 1000, maxRequests: 5 }),
  duplicateGuard = createDuplicateGuard({ ttlMs: 10 * 60 * 1000 }),
  allowedOrigins = (process.env.ALLOWED_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean),
  trustProxy = process.env.TRUST_PROXY === 'true',
  distDir = resolve(process.cwd(), 'dist'),
  logger = console,
} = {}) {
  const handleApiRequest = createApiHandler({
    mailer,
    rateLimiter,
    duplicateGuard,
    allowedOrigins,
    trustProxy,
    logger,
  });

  return createServer(async (req, res) => {
    applySecurityHeaders(res);
    const pathname = (req.url || '/').split('?')[0];

    if (pathname.startsWith('/api/')) {
      return handleApiRequest(req, res);
    }

    if (serveStaticIfAvailable(req, res, distDir)) {
      return;
    }

    return sendJson(res, 404, { success: false, message: 'Not found.' });
  });
}

// Start HTTP server when executed directly via `node server/index.js`
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  loadEnv();
  const port = Number(process.env.PORT || 5000);
  const app = createApp();
  app.listen(port, () => {
    console.info(`[isquare-server] Listening on http://localhost:${port}`);
  });
}
