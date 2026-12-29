import dotenv from 'dotenv';
dotenv.config({ quiet: true });
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { createEnquiryApiApp } from './app.js';
import { closeMailer, isSmtpConfigured } from './mailer.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

const app = createEnquiryApiApp();
const PORT = Number(process.env.PORT || 3001);

// Serve production Vite build when dist/ exists
if (fs.existsSync(path.join(distDir, 'index.html'))) {
  app.use(express.static(distDir));
  app.use((req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api/')) return next();
    return res.sendFile(path.join(distDir, 'index.html'));
  });
}

const server = app.listen(PORT, () => {
  console.log(
    `[Server] Listening on http://localhost:${PORT} (SMTP configured: ${isSmtpConfigured()})`
  );
});

function shutdown(signal) {
  console.log(`[Server] Received ${signal}, shutting down...`);
  server.close(() => {
    closeMailer();
    process.exit(0);
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
