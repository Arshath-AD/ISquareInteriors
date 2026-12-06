import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const PLACEHOLDER_VALUES = new Set([
  'your-gmail@gmail.com',
  'your-gmail-app-password',
  'your-receiving-email@gmail.com',
]);

/**
 * Load environment variables from `.env` in the repository root if present.
 * By default, existing `process.env` variables take precedence; pass `{ override: true }`
 * in dev middleware to pick up edits to `.env` dynamically.
 */
export function loadEnv(rootDir = process.cwd(), { override = false } = {}) {
  const envPath = resolve(rootDir, '.env');
  if (!existsSync(envPath)) return false;

  if (!override && typeof process.loadEnvFile === 'function') {
    process.loadEnvFile(envPath);
    return true;
  }

  const raw = readFileSync(envPath, 'utf8');
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex <= 0) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    let val = trimmed.slice(eqIndex + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (override || !(key in process.env)) {
      process.env[key] = val;
    }
  }
  return true;
}

function isUsableValue(val) {
  if (typeof val !== 'string') return false;
  const trimmed = val.trim();
  if (!trimmed) return false;
  return !PLACEHOLDER_VALUES.has(trimmed.toLowerCase());
}

/**
 * Read SMTP & admin email settings exclusively from backend environment variables.
 * Never returns or serializes secrets into client responses.
 */
export function getSmtpConfig(env = process.env) {
  const host = (env.SMTP_HOST || 'smtp.gmail.com').trim();
  const port = Number(env.SMTP_PORT || 587);
  const email = (env.SMTP_EMAIL || '').trim();
  const password = (env.SMTP_PASSWORD || '').trim();
  const adminEmail = (env.ADMIN_EMAIL || '').trim();

  const portValid = Number.isInteger(port) && port >= 1 && port <= 65535;
  const isConfigured =
    Boolean(host) &&
    portValid &&
    isUsableValue(email) &&
    isUsableValue(password) &&
    isUsableValue(adminEmail);

  return {
    host,
    port: portValid ? port : 587,
    secure: port === 465,
    email,
    password,
    adminEmail,
    isConfigured,
  };
}
