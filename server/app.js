import dotenv from 'dotenv';
import express from 'express';
import multer from 'multer';
import {
  MAX_ATTACHMENT_BYTES,
  validateAttachment,
  validateEnquiryPayload,
} from './validation.js';
import { isSmtpConfigured, sendEnquiryEmails } from './mailer.js';

dotenv.config({ quiet: true });

export function createEnquiryApiApp() {
  const app = express();

  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Security headers for API responses
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // Configurable CORS for separated deployments
  const allowedOrigins = String(process.env.CORS_ORIGIN || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  app.use((req, res, next) => {
    const origin = req.headers.origin;
    if (
      origin &&
      (allowedOrigins.includes(origin) ||
        origin.startsWith('http://localhost:') ||
        origin.startsWith('http://127.0.0.1:'))
    ) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
      res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    }
    if (req.method === 'OPTIONS') {
      return res.status(204).end();
    }
    return next();
  });

  app.use(express.json({ limit: '64kb' }));
  app.use(express.urlencoded({ extended: false, limit: '64kb' }));

  // Lightweight in-memory rate limit per IP (10 submissions per 15 minutes)
  const RATE_WINDOW_MS = 15 * 60 * 1000;
  const RATE_MAX = 10;
  const rateBuckets = new Map();

  function rateLimit(req, res, next) {
    const now = Date.now();
    const ip = req.ip || req.socket?.remoteAddress || 'unknown';

    if (rateBuckets.size > 500) {
      for (const [k, entry] of rateBuckets.entries()) {
        if (now - entry.windowStart > RATE_WINDOW_MS) {
          rateBuckets.delete(k);
        }
      }
    }

    const current = rateBuckets.get(ip);
    if (!current || now - current.windowStart > RATE_WINDOW_MS) {
      rateBuckets.set(ip, { windowStart: now, count: 1 });
      return next();
    }

    if (current.count >= RATE_MAX) {
      return res.status(429).json({
        ok: false,
        error:
          'Too many proposal requests from this connection. Please wait a few minutes and try again.',
      });
    }

    current.count += 1;
    return next();
  }

  const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
      fileSize: MAX_ATTACHMENT_BYTES,
      files: 1,
    },
  });

  function parseEnquiryUpload(req, res, next) {
    if (req.is('multipart/form-data')) {
      return upload.single('attachment')(req, res, (err) => {
        if (err instanceof multer.MulterError) {
          if (err.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({
              ok: false,
              error: 'Attachment exceeds the 5 MB file size limit.',
            });
          }
          return res.status(400).json({
            ok: false,
            error: 'Could not process the uploaded file attachment.',
          });
        }
        if (err) {
          return res.status(400).json({
            ok: false,
            error: 'Invalid multipart enquiry payload.',
          });
        }
        return next();
      });
    }
    return next();
  }

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      smtpConfigured: isSmtpConfigured(),
    });
  });

  app.post('/api/enquiry', rateLimit, parseEnquiryUpload, async (req, res) => {

    const { isValid, isSpam, errors, data } = validateEnquiryPayload(req.body);

    if (isSpam) {
      return res.status(200).json({
        ok: true,
        referenceId: `AAW-${Date.now().toString(36).toUpperCase()}`,
        autoReplySent: false,
      });
    }

    if (!isValid) {
      return res.status(400).json({
        ok: false,
        error: 'Please check the highlighted form fields and try again.',
        errors,
      });
    }

    const fileError = validateAttachment(req.file);
    if (fileError) {
      return res.status(400).json({
        ok: false,
        error: fileError,
      });
    }

    if (!isSmtpConfigured()) {
      return res.status(503).json({
        ok: false,
        code: 'SMTP_NOT_CONFIGURED',
        error:
          'SMTP mail delivery is not configured yet. Please set SMTP_HOST, SMTP_USER, SMTP_PASS, and SMTP_TO in your .env file.',
      });
    }

    try {
      const result = await sendEnquiryEmails(data, req.file || null);
      return res.status(200).json({
        ok: true,
        referenceId: result.referenceId,
        messageId: result.messageId,
        autoReplySent: result.autoReplySent,
      });
    } catch (err) {
      console.error('[SMTP] Failed to send enquiry email:', err.message);
      return res.status(502).json({
        ok: false,
        code: 'SMTP_DELIVERY_FAILED',
        error:
          'Unable to deliver your enquiry email right now due to an SMTP server connection or authentication issue. Please verify your .env SMTP settings or try again shortly.',
      });
    }
  });

  return app;
}
