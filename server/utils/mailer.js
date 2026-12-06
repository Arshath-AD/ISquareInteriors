import { createHash } from 'node:crypto';
import nodemailer from 'nodemailer';
import { getSmtpConfig } from './env.js';
import { formatBookingEmail } from './emailTemplate.js';

export class MailerConfigError extends Error {
  constructor(message = 'Email delivery service is not configured.') {
    super(message);
    this.name = 'MailerConfigError';
    this.statusCode = 503;
  }
}

export class MailerDeliveryError extends Error {
  constructor(message = 'Unable to send booking email right now.') {
    super(message);
    this.name = 'MailerDeliveryError';
    this.statusCode = 502;
  }
}

/**
 * Create a Gmail SMTP mailer using environment variables and Nodemailer.
 * Accepts optional overrides for dependency injection in tests.
 */
export function createMailer({
  getConfig = () => getSmtpConfig(),
  transportFactory = (opts) => nodemailer.createTransport(opts),
  logger = console,
} = {}) {
  let cachedSignature = '';
  let cachedTransporter = null;

  function resolveTransporter(config) {
    const signature = createHash('sha256')
      .update(`${config.host}:${config.port}:${config.email}:${config.password}`)
      .digest('hex');
    if (cachedTransporter && cachedSignature === signature) {
      return cachedTransporter;
    }

    cachedTransporter = transportFactory({
      host: config.host,
      port: config.port,
      secure: config.secure,
      requireTLS: config.port === 587,
      auth: {
        user: config.email,
        pass: config.password,
      },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });
    cachedSignature = signature;
    return cachedTransporter;
  }

  return {
    isConfigured() {
      return getConfig().isConfigured;
    },

    async sendBookingEmail(booking) {
      const config = getConfig();
      if (!config.isConfigured) {
        logger.warn('[site-visit-mailer] SMTP credentials or ADMIN_EMAIL are missing or using placeholder values.');
        throw new MailerConfigError(
          'Our booking notification service is temporarily unavailable. Please contact us directly to schedule your visit.',
        );
      }

      const { subject, text, html } = formatBookingEmail(booking);
      const transporter = resolveTransporter(config);

      try {
        const info = await transporter.sendMail({
          from: `"I Square Spaces" <${config.email}>`,
          to: config.adminEmail,
          replyTo: booking.email,
          subject,
          text,
          html,
        });
        return { messageId: info?.messageId || null };
      } catch (err) {
        // Log only safe error metadata — never passwords, auth headers, or raw env values
        logger.error('[site-visit-mailer] SMTP delivery failed', {
          bookingId: booking.bookingId,
          code: err?.code || 'SMTP_ERROR',
          command: err?.command || undefined,
          responseCode: err?.responseCode || undefined,
        });
        throw new MailerDeliveryError(
          'We could not submit your site visit request at the moment. Please try again in a few minutes.',
        );
      }
    },
  };
}
