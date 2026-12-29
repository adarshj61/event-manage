const ALLOWED_EXTENSIONS = new Set([
  '.pdf',
  '.doc',
  '.docx',
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.txt',
  '.csv',
  '.xlsx',
  '.pptx',
]);

export const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024;

export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeHeaderText(value) {
  return String(value ?? '')
    .replace(/[\r\n]+/g, ' ')
    .trim();
}

export function normalizeServices(raw) {
  if (Array.isArray(raw)) {
    return raw.map((item) => String(item).trim()).filter(Boolean).slice(0, 20);
  }
  if (typeof raw === 'string' && raw.trim()) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.map((item) => String(item).trim()).filter(Boolean).slice(0, 20);
      }
    } catch {
      return raw
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean)
        .slice(0, 20);
    }
  }
  return [];
}

export function validateAttachment(file) {
  if (!file) return null;
  const name = String(file.originalname || '');
  const dotIdx = name.lastIndexOf('.');
  const ext = dotIdx >= 0 ? name.slice(dotIdx).toLowerCase() : '';
  if (!ALLOWED_EXTENSIONS.has(ext)) {
    return 'Unsupported file format. Allowed formats: PDF, DOC, DOCX, PNG, JPG, WEBP, TXT, CSV, XLSX, PPTX.';
  }
  if (file.size > MAX_ATTACHMENT_BYTES) {
    return 'Attachment exceeds the 5 MB file size limit.';
  }
  return null;
}

export function validateEnquiryPayload(body = {}) {
  const errors = {};

  const fullName = sanitizeHeaderText(body.fullName);
  const organisation = sanitizeHeaderText(body.organisation);
  const designation = sanitizeHeaderText(body.designation);
  const email = sanitizeHeaderText(body.email);
  const mobile = sanitizeHeaderText(body.mobile);
  const category = sanitizeHeaderText(body.category);
  const location = sanitizeHeaderText(body.location);
  const audience = sanitizeHeaderText(body.audience);
  const eventDate = sanitizeHeaderText(body.eventDate);
  const duration = sanitizeHeaderText(body.duration);
  const budgetRange = sanitizeHeaderText(body.budgetRange);
  const description = String(body.description ?? '').trim().slice(0, 4000);
  const services = normalizeServices(body.services);
  const consent = body.consent === true || body.consent === 'true';
  const honeypot = String(body.website ?? '').trim();

  if (!fullName) {
    errors.fullName = 'Please enter your full name.';
  } else if (fullName.length > 120) {
    errors.fullName = 'Full name must be 120 characters or fewer.';
  }

  if (!email) {
    errors.email = 'Please enter an email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  const digits = mobile.replace(/[\s+()-]/g, '');
  const normalizedMobile =
    digits.length === 12 && digits.startsWith('91')
      ? digits.slice(2)
      : digits.length === 11 && digits.startsWith('0')
        ? digits.slice(1)
        : digits;

  if (!mobile) {
    errors.mobile = 'Please enter a mobile number.';
  } else if (!/^[6-9]\d{9}$/.test(normalizedMobile)) {
    errors.mobile = 'Please enter a valid 10-digit Indian mobile number.';
  }

  if (!category) {
    errors.category = 'Please select an event or service category.';
  }

  if (!location) {
    errors.location = 'Please specify the event location in Bihar.';
  }

  if (audience && (Number.isNaN(Number(audience)) || Number(audience) <= 0)) {
    errors.audience = 'Expected audience must be a positive number.';
  }

  if (eventDate) {
    const parsedDate = new Date(`${eventDate}T00:00:00`);
    if (Number.isNaN(parsedDate.getTime())) {
      errors.eventDate = 'Please provide a valid event date.';
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (parsedDate < today) {
        errors.eventDate = 'Please choose a present or future event date.';
      }
    }
  }

  if (!consent) {
    errors.consent = 'Please confirm that the event details provided are accurate.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    isSpam: Boolean(honeypot),
    errors,
    data: {
      fullName,
      organisation,
      designation,
      email,
      mobile,
      category,
      location,
      audience,
      eventDate,
      duration,
      budgetRange,
      description,
      services,
      consent,
    },
  };
}
