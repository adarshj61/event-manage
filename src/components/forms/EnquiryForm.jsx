import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Loader2,
  Paperclip,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { calculatorOptions } from '../../data/content';
import { useProposal } from '../../context/ProposalContext';
import Button from '../common/Button';

const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = [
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
];

const emptyForm = {
  fullName: '',
  organisation: '',
  designation: '',
  email: '',
  mobile: '',
  category: '',
  location: '',
  audience: '',
  eventDate: '',
  duration: '',
  services: [],
  budgetRange: '',
  description: '',
  attachmentName: '',
  consent: false,
  website: '',
};

export default function EnquiryForm({ variant = 'crimson' }) {
  const { proposalDraft, resetProposalDraft } = useProposal();
  const fileInputRef = useRef(null);
  const [form, setForm] = useState(emptyForm);
  const [attachmentFile, setAttachmentFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  // Auto-dismiss success message after 5 seconds so the form returns to normal
  useEffect(() => {
    if (!submitted) return undefined;
    const timer = window.setTimeout(() => {
      setSubmitted(false);
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [submitted]);

  const isLight = variant === 'light';
  const apiBase = String(import.meta.env.VITE_API_BASE_URL || '')
    .trim()
    .replace(/\/+$/, '');

  // Sync in-memory draft from Budget Planner if present
  useEffect(() => {
    const hasDraft =
      proposalDraft.eventCategory ||
      proposalDraft.eventLocation ||
      proposalDraft.expectedAudience ||
      proposalDraft.eventDuration ||
      proposalDraft.requiredServices?.length > 0 ||
      proposalDraft.customRequirements;

    if (hasDraft) {
      setForm((prev) => ({
        ...prev,
        category: proposalDraft.eventCategory || prev.category,
        location: proposalDraft.eventLocation || prev.location,
        audience: proposalDraft.expectedAudience || prev.audience,
        duration: proposalDraft.eventDuration || prev.duration,
        services:
          proposalDraft.requiredServices?.length > 0
            ? proposalDraft.requiredServices
            : prev.services,
        description: proposalDraft.customRequirements
          ? `Additional notes from budget planner: ${proposalDraft.customRequirements}${
              proposalDraft.venueType ? ` | Venue type: ${proposalDraft.venueType}` : ''
            }`
          : prev.description,
      }));
    }
  }, [proposalDraft]);

  const inputBase = isLight
    ? 'w-full min-w-0 min-h-[46px] rounded-xl bg-[var(--off-white)] border border-[rgba(25,8,12,0.16)] px-4 py-3 text-[14.5px] text-[var(--ink-dark)] placeholder:text-[rgba(85,53,61,0.58)] hover:border-[rgba(91,12,31,0.36)] focus:bg-white focus:border-[var(--burgundy)] focus:ring-2 focus:ring-[rgba(91,12,31,0.12)] focus:outline-none transition-all duration-200'
    : 'w-full min-w-0 min-h-[46px] rounded-xl bg-[rgba(22,4,8,0.28)] border border-[rgba(255,255,255,0.22)] px-4 py-3 text-[14.5px] text-white placeholder:text-[rgba(255,255,255,0.52)] hover:border-[rgba(255,255,255,0.42)] focus:bg-[rgba(22,4,8,0.46)] focus:border-[var(--soft-pink)] focus:ring-2 focus:ring-[rgba(243,203,211,0.2)] focus:outline-none transition-all duration-200';

  const labelBase = isLight
    ? 'block text-[11.5px] font-medium uppercase tracking-[0.07em] text-[var(--ink-dark)] mb-1.5'
    : 'block text-[11.5px] font-medium uppercase tracking-[0.07em] text-[var(--soft-pink)] mb-1.5';

  const sectionHeaderBase = isLight
    ? 'flex items-center justify-between gap-3 pb-2.5 border-b border-[rgba(25,8,12,0.1)]'
    : 'flex items-center justify-between gap-3 pb-2.5 border-b border-[rgba(255,255,255,0.16)]';

  const errorTextClass = isLight
    ? 'mt-1.5 flex items-center gap-1.5 text-[12px] font-medium text-[#a41e36]'
    : 'mt-1.5 flex items-center gap-1.5 text-[12px] text-[#ffd4dc]';

  const optionBg = isLight ? 'text-[#19080c] bg-white' : 'text-white bg-[#2c0610]';

  const handleField = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (submitError) setSubmitError('');
    if (submitted) setSubmitted(false);
  };

  const toggleService = (srv) => {
    setForm((prev) => {
      const exists = prev.services.includes(srv);
      return {
        ...prev,
        services: exists
          ? prev.services.filter((item) => item !== srv)
          : [...prev.services, srv],
      };
    });
    if (submitError) setSubmitError('');
    if (submitted) setSubmitted(false);
  };

  const handleAttachmentChange = (ev) => {
    const file = ev.target.files?.[0];
    if (!file) return;

    const dotIdx = file.name.lastIndexOf('.');
    const ext = dotIdx >= 0 ? file.name.slice(dotIdx).toLowerCase() : '';
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      setAttachmentFile(null);
      handleField('attachmentName', '');
      setErrors((prev) => ({
        ...prev,
        attachment:
          'Unsupported file format. Allowed: PDF, DOC, DOCX, PNG, JPG, WEBP, TXT, CSV, XLSX, PPTX.',
      }));
      ev.target.value = '';
      return;
    }

    if (file.size > MAX_ATTACHMENT_BYTES) {
      setAttachmentFile(null);
      handleField('attachmentName', '');
      setErrors((prev) => ({
        ...prev,
        attachment: 'Attachment exceeds the 5 MB file size limit.',
      }));
      ev.target.value = '';
      return;
    }

    setErrors((prev) => {
      const next = { ...prev };
      delete next.attachment;
      return next;
    });
    setAttachmentFile(file);
    handleField('attachmentName', file.name);
  };

  const handleClearAttachment = () => {
    setAttachmentFile(null);
    handleField('attachmentName', '');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    setErrors((prev) => {
      const next = { ...prev };
      delete next.attachment;
      return next;
    });
  };

  const validate = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = 'Please enter your full name.';
    if (!form.email.trim()) {
      e.email = 'Please enter an email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      e.email = 'Please enter a valid email address.';
    }
    const digits = form.mobile.replace(/[\s+()-]/g, '');
    const normalizedMobile =
      digits.length === 12 && digits.startsWith('91')
        ? digits.slice(2)
        : digits.length === 11 && digits.startsWith('0')
          ? digits.slice(1)
          : digits;
    if (!form.mobile.trim()) {
      e.mobile = 'Please enter a mobile number.';
    } else if (!/^[6-9]\d{9}$/.test(normalizedMobile)) {
      e.mobile = 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (!form.category) e.category = 'Please select an event or service category.';
    if (!form.location.trim()) e.location = 'Please specify the event location in Bihar.';
    if (form.audience && (Number.isNaN(Number(form.audience)) || Number(form.audience) <= 0)) {
      e.audience = 'Expected audience must be a positive number.';
    }
    if (form.eventDate) {
      const selected = new Date(`${form.eventDate}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selected < today) {
        e.eventDate = 'Please choose a present or future event date.';
      }
    }
    if (!form.consent) {
      e.consent = 'Please confirm that the event details provided are accurate.';
    }
    return e;
  };

  const buildBriefSummary = (source = form) => {
    const lines = [
      'AMAR ART & WORK — EVENT PROPOSAL BRIEF',
      `Name: ${source.fullName}`,
      source.organisation ? `Organisation: ${source.organisation}` : null,
      source.designation ? `Designation: ${source.designation}` : null,
      `Email: ${source.email}`,
      `Mobile: ${source.mobile}`,
      `Category: ${source.category}`,
      `Location (Bihar): ${source.location}`,
      source.audience ? `Expected Audience: ${source.audience}` : null,
      source.eventDate ? `Preferred Date: ${source.eventDate}` : null,
      source.duration ? `Duration: ${source.duration}` : null,
      source.services?.length > 0 ? `Required Services: ${source.services.join(', ')}` : null,
      source.budgetRange ? `Indicative Budget: ${source.budgetRange}` : null,
      source.attachmentName ? `Attachment: ${source.attachmentName}` : null,
      source.description ? `Notes: ${source.description}` : null,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    setSubmitError('');

    if (Object.keys(nextErrors).length > 0) {
      setSubmitError('Please review and complete the highlighted required fields above.');
      window.setTimeout(() => {
        const firstInvalid = ev.currentTarget?.querySelector('[aria-invalid="true"]');
        if (firstInvalid && typeof firstInvalid.scrollIntoView === 'function') {
          firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
          firstInvalid.focus({ preventScroll: true });
        }
      }, 40);
      return;
    }

    setSubmitting(true);
    setSubmitted(false);
    setCopied(false);

    try {
      const payload = new FormData();
      payload.append('fullName', form.fullName.trim());
      payload.append('organisation', form.organisation.trim());
      payload.append('designation', form.designation.trim());
      payload.append('email', form.email.trim());
      payload.append('mobile', form.mobile.trim());
      payload.append('category', form.category);
      payload.append('location', form.location.trim());
      payload.append('audience', form.audience.trim());
      payload.append('eventDate', form.eventDate);
      payload.append('duration', form.duration);
      payload.append('budgetRange', form.budgetRange.trim());
      payload.append('description', form.description.trim());
      payload.append('services', JSON.stringify(form.services));
      payload.append('consent', String(form.consent));
      payload.append('website', form.website);
      if (attachmentFile) {
        payload.append('attachment', attachmentFile, attachmentFile.name);
      }

      const response = await fetch(`${apiBase}/api/enquiry`, {
        method: 'POST',
        body: payload,
      });

      const body = await response.json().catch(() => ({}));

      if (!response.ok || !body.ok) {
        if (body.errors && typeof body.errors === 'object') {
          setErrors(body.errors);
        }
        throw new Error(
          body.error ||
            'Unable to send your proposal request right now. Please try again or copy the brief summary below.'
        );
      }

      setForm(emptyForm);
      setAttachmentFile(null);
      setErrors({});
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      resetProposalDraft();
      setSubmitted(true);
    } catch (err) {
      const isNetworkFailure =
        err instanceof TypeError || /failed to fetch|network/i.test(String(err?.message || ''));
      setSubmitError(
        isNetworkFailure
          ? 'Could not reach the SMTP mail server. Make sure the backend server is running and configured, or copy your brief summary below.'
          : err.message || 'Failed to submit proposal request.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm(emptyForm);
    setAttachmentFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    setErrors({});
    setSubmitError('');
    setSubmitted(false);
    setCopied(false);
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefSummary(form));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8" aria-label="Event enquiry form">
      {/* Honeypot field for automated spam filtering */}
      <input
        type="text"
        name="website"
        value={form.website}
        onChange={(e) => handleField('website', e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      {/* Group 01: Contact Details */}
      <div className="space-y-5">
        <div className={sectionHeaderBase}>
          <span className={`font-display text-[13px] uppercase tracking-[0.08em] ${isLight ? 'text-[var(--burgundy)]' : 'text-[var(--soft-pink)]'}`}>
            01 · Contact Information
          </span>
          <span className={`text-[11.5px] ${isLight ? 'text-[var(--ink-muted)]' : 'text-[rgba(255,255,255,0.72)]'}`}>
            * Required
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          <div>
            <label htmlFor="enq-fullName" className={labelBase}>
              Full Name *
            </label>
            <input
              id="enq-fullName"
              type="text"
              value={form.fullName}
              onChange={(e) => handleField('fullName', e.target.value)}
              placeholder="Your full name"
              className={inputBase}
              disabled={submitting}
              aria-invalid={Boolean(errors.fullName)}
            />
            {errors.fullName && (
              <p className={errorTextClass} role="alert">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.fullName}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor="enq-org" className={labelBase}>
              Organisation / Department
            </label>
            <input
              id="enq-org"
              type="text"
              value={form.organisation}
              onChange={(e) => handleField('organisation', e.target.value)}
              placeholder="Company, institution, or department"
              className={inputBase}
              disabled={submitting}
            />
          </div>

          <div>
            <label htmlFor="enq-email" className={labelBase}>
              Email Address *
            </label>
            <input
              id="enq-email"
              type="email"
              value={form.email}
              onChange={(e) => handleField('email', e.target.value)}
              placeholder="name@example.com"
              className={inputBase}
              disabled={submitting}
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email && (
              <p className={errorTextClass} role="alert">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor="enq-mobile" className={labelBase}>
              Mobile Number *
            </label>
            <input
              id="enq-mobile"
              type="tel"
              value={form.mobile}
              onChange={(e) => handleField('mobile', e.target.value)}
              placeholder="10-digit Indian mobile number"
              className={inputBase}
              disabled={submitting}
              aria-invalid={Boolean(errors.mobile)}
            />
            {errors.mobile && (
              <p className={errorTextClass} role="alert">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.mobile}</span>
              </p>
            )}
          </div>

          <div className="md:col-span-2">
            <label htmlFor="enq-designation" className={labelBase}>
              Designation / Role
            </label>
            <input
              id="enq-designation"
              type="text"
              value={form.designation}
              onChange={(e) => handleField('designation', e.target.value)}
              placeholder="Optional role or title"
              className={inputBase}
              disabled={submitting}
            />
          </div>
        </div>
      </div>

      {/* Group 02: Event Specifications */}
      <div className="space-y-5">
        <div className={sectionHeaderBase}>
          <span className={`font-display text-[13px] uppercase tracking-[0.08em] ${isLight ? 'text-[var(--burgundy)]' : 'text-[var(--soft-pink)]'}`}>
            02 · Event Specifications
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          <div>
            <label htmlFor="enq-category" className={labelBase}>
              Event or Service Category *
            </label>
            <select
              id="enq-category"
              value={form.category}
              onChange={(e) => handleField('category', e.target.value)}
              className={inputBase}
              disabled={submitting}
              aria-invalid={Boolean(errors.category)}
            >
              <option value="" className={optionBg}>
                Select category
              </option>
              {calculatorOptions.eventCategories.map((cat) => (
                <option key={cat} value={cat} className={optionBg}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className={errorTextClass} role="alert">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.category}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor="enq-location" className={labelBase}>
              Event Location (Bihar) *
            </label>
            <input
              id="enq-location"
              type="text"
              list="bihar-cities"
              value={form.location}
              onChange={(e) => handleField('location', e.target.value)}
              placeholder="City or district in Bihar"
              className={inputBase}
              disabled={submitting}
              aria-invalid={Boolean(errors.location)}
            />
            <datalist id="bihar-cities">
              {calculatorOptions.biharLocations.map((city) => (
                <option key={city} value={city} />
              ))}
            </datalist>
            {errors.location && (
              <p className={errorTextClass} role="alert">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.location}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor="enq-date" className={labelBase}>
              Preferred Event Date
            </label>
            <input
              id="enq-date"
              type="date"
              value={form.eventDate}
              onChange={(e) => handleField('eventDate', e.target.value)}
              className={inputBase}
              disabled={submitting}
              aria-invalid={Boolean(errors.eventDate)}
            />
            {errors.eventDate && (
              <p className={errorTextClass} role="alert">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.eventDate}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor="enq-duration" className={labelBase}>
              Event Duration
            </label>
            <select
              id="enq-duration"
              value={form.duration}
              onChange={(e) => handleField('duration', e.target.value)}
              className={inputBase}
              disabled={submitting}
            >
              <option value="" className={optionBg}>
                Select duration (optional)
              </option>
              {calculatorOptions.durations.map((dur) => (
                <option key={dur} value={dur} className={optionBg}>
                  {dur}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="enq-audience" className={labelBase}>
              Expected Audience
            </label>
            <input
              id="enq-audience"
              type="number"
              min="1"
              value={form.audience}
              onChange={(e) => handleField('audience', e.target.value)}
              placeholder="Approximate guest count"
              className={inputBase}
              disabled={submitting}
              aria-invalid={Boolean(errors.audience)}
            />
            {errors.audience && (
              <p className={errorTextClass} role="alert">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.audience}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor="enq-budget" className={labelBase}>
              Estimated Budget
            </label>
            <input
              id="enq-budget"
              type="text"
              value={form.budgetRange}
              onChange={(e) => handleField('budgetRange', e.target.value)}
              placeholder="Optional indicative budget range"
              className={inputBase}
              disabled={submitting}
            />
          </div>
        </div>
      </div>

      {/* Group 03: Services & Description */}
      <div className="space-y-5">
        <div className={sectionHeaderBase}>
          <span className={`font-display text-[13px] uppercase tracking-[0.08em] ${isLight ? 'text-[var(--burgundy)]' : 'text-[var(--soft-pink)]'}`}>
            03 · Services &amp; Project Brief
          </span>
        </div>

        <div>
          <p className={labelBase}>Required Services (Select all that apply)</p>
          <div className="flex flex-wrap gap-2 mt-2">
            {calculatorOptions.requiredServices.map((srv) => {
              const active = form.services.includes(srv);
              return (
                <button
                  key={srv}
                  type="button"
                  disabled={submitting}
                  onClick={() => toggleService(srv)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[12.5px] font-medium border transition-all duration-200 disabled:opacity-60 ${
                    active
                      ? isLight
                        ? 'bg-[var(--burgundy)] text-white border-[var(--burgundy)] shadow-sm'
                        : 'bg-white text-[var(--burgundy)] border-white shadow-sm'
                      : isLight
                        ? 'bg-[var(--off-white)] border-[rgba(25,8,12,0.18)] text-[var(--ink-dark)] hover:border-[var(--burgundy)] hover:bg-white'
                        : 'bg-[rgba(22,4,8,0.24)] border-[rgba(255,255,255,0.26)] text-white hover:border-[var(--soft-pink)] hover:bg-[rgba(255,255,255,0.08)]'
                  }`}
                >
                  {active && <Check className="w-3 h-3 shrink-0" />}
                  <span>{srv}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label htmlFor="enq-description" className={labelBase}>
            Event Description &amp; Requirements
          </label>
          <textarea
            id="enq-description"
            rows={4}
            value={form.description}
            onChange={(e) => handleField('description', e.target.value)}
            placeholder="Outline event objectives, venue preferences, technical needs, or coordination notes."
            className={`${inputBase} resize-y`}
            disabled={submitting}
          />
        </div>

        {/* Brief Attachment */}
        <div
          className={`rounded-xl border border-dashed p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
            isLight
              ? 'border-[rgba(25,8,12,0.22)] bg-[var(--off-white)] hover:border-[var(--burgundy)]'
              : 'border-[rgba(255,255,255,0.34)] bg-[rgba(22,4,8,0.2)] hover:border-[var(--soft-pink)]'
          }`}
        >
          <div className="flex items-start gap-3">
            <Paperclip className={`w-4 h-4 mt-0.5 shrink-0 ${isLight ? 'text-[var(--burgundy)]' : 'text-[var(--soft-pink)]'}`} />
            <div>
              <p className="text-[13.5px] font-medium">
                Optional Brief Attachment
              </p>
              <p className={`text-[12px] ${isLight ? 'text-[var(--ink-muted)]' : 'opacity-78'}`}>
                {form.attachmentName
                  ? `Attached file: ${form.attachmentName}`
                  : 'Attach a schedule, floor plan, or requirement brief (max 5 MB).'}
              </p>
              {errors.attachment && (
                <p className={errorTextClass} role="alert">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.attachment}</span>
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {form.attachmentName && (
              <button
                type="button"
                disabled={submitting}
                onClick={handleClearAttachment}
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-full border text-[12px] font-medium transition-colors ${
                  isLight
                    ? 'border-[rgba(25,8,12,0.2)] bg-white text-[var(--ink-dark)] hover:border-[var(--crimson)] hover:text-[var(--crimson)]'
                    : 'border-[rgba(255,255,255,0.3)] text-[var(--soft-pink)] hover:bg-[rgba(255,255,255,0.1)]'
                }`}
                aria-label="Remove attachment"
              >
                <X className="w-3.5 h-3.5" />
                <span>Remove</span>
              </button>
            )}
            <label
              className={`inline-flex items-center px-4 py-2 rounded-full border text-[12.5px] font-medium transition-colors cursor-pointer shrink-0 ${
                isLight
                  ? 'border-[rgba(25,8,12,0.28)] bg-white text-[var(--ink-dark)] hover:border-[var(--burgundy)] hover:text-[var(--burgundy)]'
                  : 'border-[rgba(255,255,255,0.45)] text-white hover:bg-[rgba(255,255,255,0.12)]'
              }`}
            >
              <span>{form.attachmentName ? 'Change File' : 'Choose File'}</span>
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.webp,.txt,.csv,.xlsx,.pptx"
                className="sr-only"
                disabled={submitting}
                onChange={handleAttachmentChange}
              />
            </label>
          </div>
        </div>
      </div>

      {/* Consent & Privacy Notice */}
      <div className="space-y-2.5 pt-1">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={form.consent}
            onChange={(e) => handleField('consent', e.target.checked)}
            disabled={submitting}
            aria-invalid={Boolean(errors.consent)}
            className="mt-0.5 w-4 h-4 rounded accent-[#5b0c1f]"
          />
          <span className={`text-[13px] leading-[1.48] ${isLight ? 'text-[var(--ink-dark)]' : 'opacity-92'}`}>
            I confirm that the event details provided above are accurate for preparing an event proposal brief with Amar Art and Work.
          </span>
        </label>
        {errors.consent && (
          <p className={errorTextClass} role="alert">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.consent}</span>
          </p>
        )}
        <p className={`text-[11.5px] flex items-start gap-2 pt-0.5 ${isLight ? 'text-[var(--ink-muted)]' : 'opacity-78'}`}>
          <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          <span>
            Privacy notice: Information entered here is sent directly to the Amar Art and Work proposal desk via SMTP and is not shared with third parties.
          </span>
        </p>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-2">
        <Button
          type="submit"
          variant={isLight ? 'dark' : 'primary'}
          size="lg"
          disabled={submitting}
          className="w-full sm:w-auto"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin shrink-0" />
              <span>Sending Proposal Request...</span>
            </>
          ) : (
            <>
              <Send className="w-3.5 h-3.5 shrink-0" />
              <span>Submit Proposal Request</span>
            </>
          )}
        </Button>
        <button
          type="button"
          onClick={handleReset}
          disabled={submitting}
          className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border text-[13.5px] font-medium transition-all duration-200 disabled:opacity-60 ${
            isLight
              ? 'border-[rgba(25,8,12,0.24)] text-[var(--ink-dark)] hover:border-[var(--burgundy)] hover:text-[var(--burgundy)] hover:bg-[var(--off-white)]'
              : 'border-[rgba(255,255,255,0.4)] text-white hover:bg-[rgba(255,255,255,0.1)]'
          }`}
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Form</span>
        </button>
      </div>

      {/* Delivery Error Banner with Brief Copy Fallback */}
      {submitError && (
        <div
          role="alert"
          aria-live="assertive"
          className="rounded-xl p-5 border border-[rgba(255,212,220,0.42)] bg-[var(--deep-black)] text-white space-y-3 shadow-lg"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-[var(--soft-pink)] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-medium text-[15px]">
                Unable to send proposal request
              </p>
              <p className="text-[13px] text-[rgba(255,255,255,0.86)] leading-[1.5]">
                {submitError}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[rgba(255,255,255,0.36)] text-[12.5px] text-white hover:border-[var(--soft-pink)] hover:text-[var(--soft-pink)] transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Brief Copied' : 'Copy Brief Summary'}</span>
          </button>
        </div>
      )}

      {/* Success Confirmation Message (auto-clears after 5 seconds) */}
      {submitted && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl p-4 sm:p-5 border border-[rgba(243,203,211,0.34)] bg-[var(--deep-black)] text-white flex items-center gap-3 shadow-lg"
        >
          <CheckCircle2 className="w-5 h-5 text-[var(--soft-pink)] shrink-0" />
          <p className="font-medium text-[15px]">
            Successfully sent
          </p>
        </div>
      )}
    </form>
  );
}
