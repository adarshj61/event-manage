import nodemailer from 'nodemailer';
import { escapeHtml, sanitizeHeaderText } from './validation.js';

function parseBool(value, fallback = false) {
  if (value === undefined || value === null || value === '') return fallback;
  return String(value).trim().toLowerCase() === 'true';
}

export function getSmtpConfig() {
  const host = String(process.env.SMTP_HOST || '').trim();
  const port = Number(process.env.SMTP_PORT || 587);
  const secure = process.env.SMTP_SECURE
    ? parseBool(process.env.SMTP_SECURE)
    : port === 465;
  const user = String(process.env.SMTP_USER || '').trim();
  const pass = String(process.env.SMTP_PASS || '').trim();
  const fromName = sanitizeHeaderText(process.env.SMTP_FROM_NAME || 'Amar Art and Work');
  const fromAddress = String(process.env.SMTP_FROM || user).trim();
  const toAddress = String(process.env.SMTP_TO || user).trim();
  const sendAutoReply = parseBool(process.env.SMTP_SEND_AUTOREPLY, true);

  return {
    host,
    port,
    secure,
    user,
    pass,
    fromName,
    fromAddress,
    toAddress,
    sendAutoReply,
  };
}

export function isSmtpConfigured() {
  const cfg = getSmtpConfig();
  return Boolean(
    cfg.host &&
      Number.isFinite(cfg.port) &&
      cfg.port > 0 &&
      cfg.user &&
      cfg.pass &&
      cfg.fromAddress &&
      cfg.toAddress
  );
}

let cachedTransporter = null;
let cachedConfigKey = '';

function getTransporter() {
  const cfg = getSmtpConfig();
  const key = `${cfg.host}:${cfg.port}:${cfg.secure}:${cfg.user}`;

  if (!cachedTransporter || cachedConfigKey !== key) {
    cachedTransporter = nodemailer.createTransport({
      host: cfg.host,
      port: cfg.port,
      secure: cfg.secure,
      auth: {
        user: cfg.user,
        pass: cfg.pass,
      },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });
    cachedConfigKey = key;
  }

  return { transporter: cachedTransporter, cfg };
}

export function closeMailer() {
  if (cachedTransporter && typeof cachedTransporter.close === 'function') {
    cachedTransporter.close();
  }
  cachedTransporter = null;
  cachedConfigKey = '';
}

function buildRows(data, referenceId, attachmentName) {
  return [
    ['Reference ID', referenceId],
    ['Full Name', data.fullName],
    ['Organisation / Department', data.organisation || 'Not specified'],
    ['Designation / Role', data.designation || 'Not specified'],
    ['Email Address', data.email],
    ['Mobile Number', data.mobile],
    ['Event / Service Category', data.category],
    ['Location (Bihar)', data.location],
    ['Preferred Event Date', data.eventDate || 'Flexible / Not specified'],
    ['Event Duration', data.duration || 'Not specified'],
    ['Expected Audience', data.audience || 'Not specified'],
    ['Estimated Budget', data.budgetRange || 'Not specified'],
    [
      'Required Services',
      data.services.length > 0 ? data.services.join(', ') : 'Not specified',
    ],
    ['Brief Attachment', attachmentName || 'None'],
  ];
}

export function buildEnquiryText(data, referenceId, attachmentName) {
  const rows = buildRows(data, referenceId, attachmentName);
  const lines = [
    'AMAR ART & WORK — NEW EVENT PROPOSAL ENQUIRY',
    '================================================',
    '',
    ...rows.map(([label, value]) => `${label}: ${value}`),
    '',
    'Event Description & Requirements:',
    data.description || 'No additional notes provided.',
  ];
  return lines.join('\n');
}

const EMAIL_HEAD_STYLE = `
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="x-apple-disable-message-reformatting" />
    <style>
      body, table, td, p, a, div {
        -webkit-text-size-adjust: 100%;
        -ms-text-size-adjust: 100%;
      }
      table, td {
        mso-table-lspace: 0pt;
        mso-table-rspace: 0pt;
      }
      @media only screen and (max-width: 600px) {
        .email-outer {
          padding: 12px 8px !important;
        }
        .email-header {
          padding: 20px 18px !important;
        }
        .email-pad {
          padding-left: 18px !important;
          padding-right: 18px !important;
        }
        .email-title {
          font-size: 20px !important;
        }
        .meta-col {
          display: block !important;
          width: 100% !important;
          box-sizing: border-box !important;
          padding: 8px 0 !important;
          border-left: none !important;
          border-top: 1px solid #eadce0 !important;
        }
        .meta-col-first {
          border-top: none !important;
          padding-top: 0 !important;
        }
        .meta-col-last {
          padding-bottom: 0 !important;
        }
        .spec-label {
          display: block !important;
          width: 100% !important;
          box-sizing: border-box !important;
          padding: 10px 14px 3px !important;
          border-bottom: none !important;
          border-right: none !important;
        }
        .spec-value {
          display: block !important;
          width: 100% !important;
          box-sizing: border-box !important;
          padding: 0 14px 10px !important;
        }
      }
    </style>`;

export function buildEnquiryHtml(data, referenceId, attachmentName) {
  const rows = buildRows(data, referenceId, attachmentName);
  const tableRows = rows
    .map(
      ([label, value], idx) => `
        <tr>
          <td class="spec-label" style="padding:11px 14px;border-bottom:${idx === rows.length - 1 ? '0' : '1px solid #eadce0'};border-right:1px solid #eadce0;background-color:#fbf9fa;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#5b0c1f;width:35%;vertical-align:top;line-height:1.45;">
            ${escapeHtml(label)}
          </td>
          <td class="spec-value" style="padding:11px 14px;border-bottom:${idx === rows.length - 1 ? '0' : '1px solid #eadce0'};font-size:14px;color:#160408;vertical-align:top;line-height:1.5;word-break:break-word;overflow-wrap:anywhere;">
            ${escapeHtml(value)}
          </td>
        </tr>`
    )
    .join('');

  const notesHtml = data.description
    ? escapeHtml(data.description).replace(/\n/g, '<br />')
    : 'No additional notes provided.';

  return `<!doctype html>
<html lang="en">
  <head>
    <title>New Event Proposal Request - Amar Art and Work</title>
    ${EMAIL_HEAD_STYLE}
  </head>
  <body style="margin:0;padding:0;background-color:#f6eff1;font-family:Arial,Helvetica,sans-serif;color:#160408;">
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color:#f6eff1;">
      <tr>
        <td align="center" class="email-outer" style="padding:24px 12px;">
          <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:620px;width:100%;margin:0 auto;background-color:#ffffff;border:1px solid #e6d5da;border-radius:12px;overflow:hidden;border-collapse:separate;">
            <tr>
              <td class="email-header" style="background-color:#5b0c1f;padding:24px 28px;color:#ffffff;">
                <p style="margin:0 0 6px;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#f3cbd3;">
                  Amar Art and Work · Direct Proposal Desk
                </p>
                <h1 class="email-title" style="margin:0;font-size:22px;font-weight:600;line-height:1.25;color:#ffffff;">
                  New Event Proposal Request
                </h1>
              </td>
            </tr>
            <tr>
              <td class="email-pad" style="padding:20px 28px 10px;">
                <p style="margin:0;font-size:14px;line-height:1.6;color:#55353d;">
                  A new enquiry has been submitted from the website contact form for
                  <strong style="color:#160408;">${escapeHtml(data.category)}</strong> in
                  <strong style="color:#160408;">${escapeHtml(data.location)}</strong>.
                </p>
              </td>
            </tr>
            <tr>
              <td class="email-pad" style="padding:8px 28px 14px;">
                <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color:#fbf9fa;border:1px solid #eadce0;border-radius:8px;table-layout:fixed;">
                  <tr>
                    <td style="padding:12px 14px;">
                      <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
                        <tr>
                          <td class="meta-col meta-col-first" style="width:34%;vertical-align:top;padding-right:10px;">
                            <p style="margin:0 0 3px;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#5b0c1f;">
                              Reference
                            </p>
                            <p style="margin:0;font-size:13px;font-weight:600;color:#160408;word-break:break-word;">
                              ${escapeHtml(referenceId)}
                            </p>
                          </td>
                          <td class="meta-col" style="width:33%;vertical-align:top;padding:0 10px;border-left:1px solid #eadce0;">
                            <p style="margin:0 0 3px;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#5b0c1f;">
                              Category
                            </p>
                            <p style="margin:0;font-size:13px;font-weight:600;color:#160408;word-break:break-word;">
                              ${escapeHtml(data.category)}
                            </p>
                          </td>
                          <td class="meta-col meta-col-last" style="width:33%;vertical-align:top;padding-left:10px;border-left:1px solid #eadce0;">
                            <p style="margin:0 0 3px;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#5b0c1f;">
                              Location
                            </p>
                            <p style="margin:0;font-size:13px;font-weight:600;color:#160408;word-break:break-word;">
                              ${escapeHtml(data.location)}
                            </p>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td class="email-pad" style="padding:4px 28px 14px;">
                <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;border:1px solid #eadce0;table-layout:fixed;">
                  ${tableRows}
                </table>
              </td>
            </tr>
            <tr>
              <td class="email-pad" style="padding:4px 28px 24px;">
                <p style="margin:0 0 8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.07em;color:#5b0c1f;">
                  Event Description &amp; Requirements
                </p>
                <div style="padding:14px 16px;background-color:#fbf9fa;border:1px solid #eadce0;border-radius:8px;font-size:14px;line-height:1.6;color:#160408;word-break:break-word;overflow-wrap:anywhere;">
                  ${notesHtml}
                </div>
              </td>
            </tr>
            <tr>
              <td class="email-pad" style="background-color:#160408;padding:16px 28px;color:#f3cbd3;font-size:12px;line-height:1.5;">
                Amar Art and Work · 360-Degree Event &amp; Marketing Solutions · Bihar, India
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function buildAutoReplyText(data, referenceId) {
  return [
    `Dear ${data.fullName},`,
    '',
    'Thank you for submitting your event proposal brief to Amar Art and Work.',
    `Reference ID: ${referenceId}`,
    `Event Category: ${data.category}`,
    `Location (Bihar): ${data.location}`,
    data.eventDate ? `Preferred Date: ${data.eventDate}` : null,
    '',
    'Our team is reviewing your scope, venue context, and production requirements and will respond with next steps.',
    '',
    'Regards,',
    'Amar Art and Work',
    '360-Degree Event & Marketing Solutions · Bihar, India',
  ]
    .filter(Boolean)
    .join('\n');
}

export function buildAutoReplyHtml(data, referenceId) {
  const summaryRows = [
    ['Reference ID', referenceId],
    ['Event Category', data.category],
    ['Location (Bihar)', data.location],
    ['Preferred Date', data.eventDate || 'Flexible / Not specified'],
    [
      'Required Services',
      data.services.length > 0 ? data.services.join(', ') : 'To be discussed',
    ],
  ];

  const summaryHtml = summaryRows
    .map(
      ([label, value], idx) => `
        <tr>
          <td class="spec-label" style="padding:10px 14px;border-bottom:${idx === summaryRows.length - 1 ? '0' : '1px solid #eadce0'};border-right:1px solid #eadce0;background-color:#fbf9fa;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#5b0c1f;width:36%;vertical-align:top;line-height:1.45;">
            ${escapeHtml(label)}
          </td>
          <td class="spec-value" style="padding:10px 14px;border-bottom:${idx === summaryRows.length - 1 ? '0' : '1px solid #eadce0'};font-size:14px;color:#160408;vertical-align:top;line-height:1.5;word-break:break-word;overflow-wrap:anywhere;">
            ${escapeHtml(value)}
          </td>
        </tr>`
    )
    .join('');

  return `<!doctype html>
<html lang="en">
  <head>
    <title>Proposal Brief Received - Amar Art and Work</title>
    ${EMAIL_HEAD_STYLE}
  </head>
  <body style="margin:0;padding:0;background-color:#f6eff1;font-family:Arial,Helvetica,sans-serif;color:#160408;">
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background-color:#f6eff1;">
      <tr>
        <td align="center" class="email-outer" style="padding:24px 12px;">
          <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:600px;width:100%;margin:0 auto;background-color:#ffffff;border:1px solid #e6d5da;border-radius:12px;overflow:hidden;border-collapse:separate;">
            <tr>
              <td class="email-header" style="background-color:#5b0c1f;padding:24px 28px;color:#ffffff;">
                <p style="margin:0 0 6px;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#f3cbd3;">
                  Amar Art and Work · Bihar, India
                </p>
                <h1 class="email-title" style="margin:0;font-size:21px;font-weight:600;line-height:1.25;color:#ffffff;">
                  Proposal Brief Received
                </h1>
              </td>
            </tr>
            <tr>
              <td class="email-pad" style="padding:22px 28px 14px;font-size:14px;line-height:1.65;color:#160408;">
                <p style="margin:0 0 10px;">Dear ${escapeHtml(data.fullName)},</p>
                <p style="margin:0;color:#55353d;">
                  Thank you for contacting Amar Art and Work. We have received your enquiry and recorded your event details under reference <strong style="color:#5b0c1f;">${escapeHtml(referenceId)}</strong>.
                </p>
              </td>
            </tr>
            <tr>
              <td class="email-pad" style="padding:4px 28px 16px;">
                <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;border:1px solid #eadce0;table-layout:fixed;">
                  ${summaryHtml}
                </table>
              </td>
            </tr>
            <tr>
              <td class="email-pad" style="padding:0 28px 24px;font-size:14px;line-height:1.65;color:#55353d;">
                Our coordination desk will review your brief and follow up regarding venue requirements, production alignment, and quotation details.
              </td>
            </tr>
            <tr>
              <td class="email-pad" style="background-color:#160408;padding:16px 28px;color:#f3cbd3;font-size:12px;line-height:1.5;">
                Amar Art and Work · 360-Degree Event &amp; Marketing Solutions · Bihar, India
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export async function sendEnquiryEmails(data, file = null) {
  const { transporter, cfg } = getTransporter();
  const referenceId = `AAW-${Date.now().toString(36).toUpperCase()}`;
  const attachmentName = file?.originalname ? sanitizeHeaderText(file.originalname) : '';

  const attachments = file
    ? [
        {
          filename: attachmentName || 'brief-attachment',
          content: file.buffer,
          contentType: file.mimetype || 'application/octet-stream',
        },
      ]
    : [];

  const subject = sanitizeHeaderText(
    `[${referenceId}] Event Proposal Enquiry: ${data.category} - ${data.location}`
  );

  const info = await transporter.sendMail({
    from: `"${cfg.fromName}" <${cfg.fromAddress}>`,
    to: cfg.toAddress,
    replyTo: `"${data.fullName}" <${data.email}>`,
    subject,
    text: buildEnquiryText(data, referenceId, attachmentName),
    html: buildEnquiryHtml(data, referenceId, attachmentName),
    attachments,
  });

  let autoReplySent = false;
  if (cfg.sendAutoReply) {
    try {
      await transporter.sendMail({
        from: `"${cfg.fromName}" <${cfg.fromAddress}>`,
        to: `"${data.fullName}" <${data.email}>`,
        replyTo: cfg.toAddress,
        subject: sanitizeHeaderText(`Proposal Brief Received (${referenceId}) - Amar Art and Work`),
        text: buildAutoReplyText(data, referenceId),
        html: buildAutoReplyHtml(data, referenceId),
      });
      autoReplySent = true;
    } catch (replyErr) {
      console.warn('[SMTP] Auto-reply email skipped:', replyErr.message);
    }
  }

  return {
    referenceId,
    messageId: info.messageId || '',
    autoReplySent,
  };
}
