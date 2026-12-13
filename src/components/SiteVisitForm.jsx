import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Loader2,
  RotateCcw,
} from 'lucide-react';
import {
  BEDROOM_OPTIONS,
  BUDGET_OPTIONS,
  FIELD_LIMITS,
  INTERIOR_WORK_TYPES,
  PROPERTY_TYPES,
  TIME_SLOTS,
} from '../data/siteVisitOptions';
import {
  addDaysIsoDate,
  getTodayIsoDate,
  validateSiteVisitPayload,
} from '../utils/siteVisitValidation';
import { getBusinessEmail, getBusinessPhones } from '../data/config';

const INITIAL_FORM = {
  fullName: '',
  mobileNumber: '',
  email: '',
  whatsappNumber: '',
  propertyType: '',
  propertyAddress: '',
  city: '',
  pincode: '',
  interiorWorkTypes: [],
  propertySizeSqFt: '',
  bedrooms: '',
  budget: '',
  preferredDate: '',
  preferredTimeSlot: '',
  additionalMessage: '',
  website: '', // invisible honeypot trap
};

function formatDisplayDate(isoDate) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate || '');
  if (!match) return isoDate;
  const d = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'UTC',
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(d);
}

function FieldLabel({ htmlFor, children, required = false, optional = false }) {
  return (
    <label
      htmlFor={htmlFor}
      className="block text-xs font-semibold tracking-wider uppercase text-obsidian mb-2"
    >
      {children}
      {required && <span className="text-amber ml-1" aria-hidden="true">*</span>}
      {optional && <span className="text-stone font-normal normal-case tracking-normal ml-1.5">(Optional)</span>}
    </label>
  );
}

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-xs text-red-700 font-medium">
      {message}
    </p>
  );
}

function SectionTitle({ num, title, subtitle }) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-3 mb-1.5">
        <span className="micro-label text-amber">{num}</span>
        <span className="w-6 h-px bg-amber/50" />
        <h3 className="font-display font-bold text-base md:text-lg text-obsidian tracking-tight">
          {title}
        </h3>
      </div>
      {subtitle && <p className="text-xs text-stone">{subtitle}</p>}
    </div>
  );
}

function inputClasses(hasError) {
  return `w-full bg-white px-4 py-3 text-sm text-obsidian placeholder:text-stone/45
    border transition-colors duration-200
    focus:outline-none focus:ring-1
    ${hasError
      ? 'border-red-600 focus:border-red-600 focus:ring-red-600'
      : 'border-obsidian/15 focus:border-amber focus:ring-amber'
    }`;
}

export default function SiteVisitForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState(null);

  const submittingRef = useRef(false);
  const formTopRef = useRef(null);
  const confirmationRef = useRef(null);

  const todayIso = getTodayIsoDate();
  const maxDateIso = addDaysIsoDate(todayIso, FIELD_LIMITS.maxDaysAhead);

  function updateField(field, value) {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (submitAttempted || touched[field]) {
        const result = validateSiteVisitPayload(next, { todayIso });
        setErrors((prevErrs) => ({
          ...prevErrs,
          [field]: result.errors[field] || undefined,
        }));
      }
      return next;
    });
    if (serverError) setServerError('');
  }

  function handleBlur(field) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const result = validateSiteVisitPayload(form, { todayIso });
    setErrors((prevErrs) => ({
      ...prevErrs,
      [field]: result.errors[field] || undefined,
    }));
  }

  function toggleWorkType(workType) {
    setForm((prev) => {
      const exists = prev.interiorWorkTypes.includes(workType);
      const nextWorkTypes = exists
        ? prev.interiorWorkTypes.filter((item) => item !== workType)
        : [...prev.interiorWorkTypes, workType];
      const next = { ...prev, interiorWorkTypes: nextWorkTypes };
      if (submitAttempted || touched.interiorWorkTypes) {
        const result = validateSiteVisitPayload(next, { todayIso });
        setErrors((prevErrs) => ({
          ...prevErrs,
          interiorWorkTypes: result.errors.interiorWorkTypes || undefined,
        }));
      }
      return next;
    });
    setTouched((prev) => ({ ...prev, interiorWorkTypes: true }));
    if (serverError) setServerError('');
  }

  function selectTimeSlot(slot) {
    setTouched((prev) => ({ ...prev, preferredTimeSlot: true }));
    updateField('preferredTimeSlot', slot);
  }

  function copyMobileToWhatsapp() {
    if (!form.mobileNumber.trim()) return;
    setTouched((prev) => ({ ...prev, whatsappNumber: true }));
    updateField('whatsappNumber', form.mobileNumber);
  }

  function scrollToFieldOrBanner(firstErrorKey) {
    const fieldElement = firstErrorKey ? document.getElementById(`sv-${firstErrorKey}`) : null;
    if (fieldElement) {
      fieldElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (typeof fieldElement.focus === 'function') {
        fieldElement.focus({ preventScroll: true });
      }
      return;
    }
    formTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (submittingRef.current) return;

    setSubmitAttempted(true);
    setServerError('');

    const validation = validateSiteVisitPayload(form, { todayIso });
    if (!validation.valid) {
      setErrors(validation.errors);
      const firstKey = Object.keys(validation.errors)[0];
      scrollToFieldOrBanner(firstKey);
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/site-visit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      let data = null;
      try {
        data = await response.json();
      } catch {
        data = null;
      }

      if (!response.ok || !data?.success) {
        if (data?.errors && typeof data.errors === 'object') {
          setErrors(data.errors);
          const firstKey = Object.keys(data.errors)[0];
          scrollToFieldOrBanner(firstKey);
        } else {
          formTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        setServerError(
          data?.message ||
            'We could not submit your booking request right now. Please try again shortly.',
        );
        return;
      }

      setConfirmation(data);
      setErrors({});
      setTouched({});
      setSubmitAttempted(false);
      requestAnimationFrame(() => {
        confirmationRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    } catch {
      setServerError(
        'Network error — please check your internet connection and try again.',
      );
      formTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  function handleBookAnother() {
    setForm(INITIAL_FORM);
    setErrors({});
    setTouched({});
    setSubmitAttempted(false);
    setServerError('');
    setConfirmation(null);
    requestAnimationFrame(() => {
      formTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  // ── Confirmation state ─────────────────────────────────────────────────────
  if (confirmation) {
    const summary = confirmation.booking || {};
    const businessEmail = getBusinessEmail();
    const businessPhones = getBusinessPhones();
    return (
      <div
        ref={confirmationRef}
        className="bg-white border border-obsidian/10 border-t-4 border-t-amber p-6 sm:p-10 md:p-12 shadow-sm"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-obsidian/10">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-amber flex items-center justify-center shrink-0 text-white">
              <CheckCircle2 size={24} />
            </div>
            <div>
              <span className="micro-label text-amber block mb-1">Booking Confirmed</span>
              <h3 className="font-display text-display-sm font-bold text-obsidian">
                Site Visit Request Received
              </h3>
            </div>
          </div>
          <div className="bg-obsidian text-white px-4 py-2.5 self-start sm:self-auto">
            <span className="block text-[10px] tracking-micro uppercase text-amber font-semibold">
              Reference ID
            </span>
            <span className="font-mono text-sm font-bold tracking-wider">
              {confirmation.bookingId}
            </span>
          </div>
        </div>

        <p className="text-stone text-sm leading-relaxed mt-6 mb-8">
          Thank you, <strong className="text-obsidian">{summary.fullName || 'valued client'}</strong>.{' '}
          {confirmation.message} Our team will reach out within{' '}
          <strong className="text-obsidian">24 hours</strong> to confirm your appointment, and you will
          receive your itemised quotation within <strong className="text-obsidian">48 hours</strong> of the visit.
        </p>

        {/* Booking summary grid */}
        <div className="bg-alabaster p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8 border border-obsidian/[0.08]">
          <div>
            <p className="micro-label text-stone mb-1">Contact</p>
            <p className="text-sm font-semibold text-obsidian">{summary.mobileNumber}</p>
            <p className="text-xs text-stone break-all">{summary.email}</p>
          </div>
          <div>
            <p className="micro-label text-stone mb-1">Property</p>
            <p className="text-sm font-semibold text-obsidian">{summary.propertyType}</p>
            <p className="text-xs text-stone">{summary.city}</p>
          </div>
          <div>
            <p className="micro-label text-stone mb-1">Preferred Visit</p>
            <p className="text-sm font-semibold text-obsidian">
              {formatDisplayDate(summary.preferredDate)}
            </p>
            <p className="text-xs text-stone">{summary.preferredTimeSlot}</p>
          </div>
          <div>
            <p className="micro-label text-stone mb-1">Estimated Budget</p>
            <p className="text-sm font-semibold text-obsidian">{summary.budget}</p>
          </div>
          <div className="sm:col-span-2">
            <p className="micro-label text-stone mb-2">Selected Interior Work</p>
            <div className="flex flex-wrap gap-1.5">
              {(summary.interiorWorkTypes || []).map((item) => (
                <span
                  key={item}
                  className="text-xs font-medium bg-white border border-obsidian/15 px-2.5 py-1 text-obsidian"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleBookAnother}
            className="btn-ghost-dark"
          >
            <RotateCcw size={14} /> Book Another Site Visit
          </button>
          <Link to="/projects" className="btn-primary">
            Explore Our Projects <ArrowRight size={14} />
          </Link>
        </div>

        {(businessEmail || businessPhones.length > 0) && (
          <div className="mt-8 pt-6 border-t border-obsidian/10 text-xs text-stone flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>Need to update your visit details? Reach us directly:</span>
            {businessEmail && (
              <a
                href={`mailto:${businessEmail}`}
                className="font-semibold text-obsidian hover:text-amber transition-colors underline underline-offset-2 break-all"
              >
                {businessEmail}
              </a>
            )}
            {businessPhones.map((phoneItem) => (
              <a
                key={phoneItem.key}
                href={phoneItem.href}
                className="font-semibold text-obsidian hover:text-amber transition-colors underline underline-offset-2"
              >
                {phoneItem.value}
              </a>
            ))}
          </div>
        )}
      </div>
    );
  }

  // ── Booking form ───────────────────────────────────────────────────────────
  const hasVisibleErrors = Object.values(errors).some(Boolean);

  return (
    <form
      ref={formTopRef}
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-obsidian/10 border-t-4 border-t-amber p-6 sm:p-10 md:p-12 shadow-sm relative"
      aria-label="Site Visit Booking Form"
    >
      {/* Top form header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-8 border-b border-obsidian/10">
        <div>
          <span className="micro-label text-amber block mb-2">• Booking Details</span>
          <h3 className="font-display text-display-sm font-bold text-obsidian tracking-tight">
            Schedule Your Free Site Visit
          </h3>
        </div>
        <p className="text-xs text-stone">
          Fields marked with <span className="text-amber font-bold">*</span> are required
        </p>
      </div>

      {/* Server or summary error banner */}
      {serverError && (
        <div
          role="alert"
          className="mb-8 flex items-start gap-3 bg-red-50 border border-red-300 p-4 text-red-900"
        >
          <AlertCircle size={18} className="shrink-0 mt-0.5 text-red-700" />
          <div className="text-xs sm:text-sm leading-relaxed">
            <p className="font-semibold">Unable to complete submission</p>
            <p className="mt-0.5">{serverError}</p>
          </div>
        </div>
      )}

      {!serverError && submitAttempted && hasVisibleErrors && (
        <div
          role="alert"
          className="mb-8 flex items-start gap-3 bg-amber/10 border border-amber p-4 text-obsidian"
        >
          <AlertCircle size={18} className="shrink-0 mt-0.5 text-amber-dark" />
          <p className="text-xs sm:text-sm">
            Please review the highlighted fields below before confirming your site visit.
          </p>
        </div>
      )}

      {/* Invisible honeypot spam trap */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '-9999px',
          width: '1px',
          height: '1px',
          overflow: 'hidden',
        }}
      >
        <label htmlFor="sv-website">Website</label>
        <input
          id="sv-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm((prev) => ({ ...prev, website: e.target.value }))}
        />
      </div>

      <div className="space-y-10">
        {/* ══ 01. PERSONAL INFORMATION ═══════════════════════════════════════ */}
        <section aria-label="Personal Information">
          <SectionTitle
            num="01"
            title="Personal Information"
            subtitle="Tell us who we'll be meeting and how to confirm your appointment."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Full Name */}
            <div>
              <FieldLabel htmlFor="sv-fullName" required>Full Name</FieldLabel>
              <input
                id="sv-fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                required
                maxLength={FIELD_LIMITS.fullNameMax}
                placeholder="e.g. Aarav Sundaram"
                value={form.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
                onBlur={() => handleBlur('fullName')}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'err-fullName' : undefined}
                className={inputClasses(Boolean(errors.fullName))}
              />
              <FieldError id="err-fullName" message={errors.fullName} />
            </div>

            {/* Email Address */}
            <div>
              <FieldLabel htmlFor="sv-email" required>Email Address</FieldLabel>
              <input
                id="sv-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={FIELD_LIMITS.emailMax}
                placeholder="e.g. aarav@example.com"
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
                onBlur={() => handleBlur('email')}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'err-email' : undefined}
                className={inputClasses(Boolean(errors.email))}
              />
              <FieldError id="err-email" message={errors.email} />
            </div>

            {/* Mobile Number */}
            <div>
              <FieldLabel htmlFor="sv-mobileNumber" required>Mobile Number</FieldLabel>
              <input
                id="sv-mobileNumber"
                name="mobileNumber"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                maxLength={24}
                placeholder="e.g. +91 98765 43210"
                value={form.mobileNumber}
                onChange={(e) => updateField('mobileNumber', e.target.value)}
                onBlur={() => handleBlur('mobileNumber')}
                aria-invalid={Boolean(errors.mobileNumber)}
                aria-describedby={errors.mobileNumber ? 'err-mobileNumber' : undefined}
                className={inputClasses(Boolean(errors.mobileNumber))}
              />
              <FieldError id="err-mobileNumber" message={errors.mobileNumber} />
            </div>

            {/* WhatsApp Number */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <label
                  htmlFor="sv-whatsappNumber"
                  className="block text-xs font-semibold tracking-wider uppercase text-obsidian"
                >
                  WhatsApp Number
                  <span className="text-stone font-normal normal-case tracking-normal ml-1.5">
                    (Optional)
                  </span>
                </label>
                {form.mobileNumber.trim() && form.whatsappNumber !== form.mobileNumber && (
                  <button
                    type="button"
                    onClick={copyMobileToWhatsapp}
                    className="text-[11px] font-semibold text-amber-dark hover:text-obsidian underline underline-offset-2 transition-colors"
                  >
                    Same as mobile
                  </button>
                )}
              </div>
              <input
                id="sv-whatsappNumber"
                name="whatsappNumber"
                type="tel"
                inputMode="tel"
                maxLength={24}
                placeholder="e.g. +91 98765 43210"
                value={form.whatsappNumber}
                onChange={(e) => updateField('whatsappNumber', e.target.value)}
                onBlur={() => handleBlur('whatsappNumber')}
                aria-invalid={Boolean(errors.whatsappNumber)}
                aria-describedby={errors.whatsappNumber ? 'err-whatsappNumber' : undefined}
                className={inputClasses(Boolean(errors.whatsappNumber))}
              />
              <FieldError id="err-whatsappNumber" message={errors.whatsappNumber} />
            </div>
          </div>
        </section>

        {/* ══ 02. PROPERTY INFORMATION ═══════════════════════════════════════ */}
        <section className="border-t border-obsidian/10 pt-9" aria-label="Property Information">
          <SectionTitle
            num="02"
            title="Property Information"
            subtitle="Where is the site located so we can assign the right designer?"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Property Type */}
            <div>
              <FieldLabel htmlFor="sv-propertyType" required>Property Type</FieldLabel>
              <select
                id="sv-propertyType"
                name="propertyType"
                required
                value={form.propertyType}
                onChange={(e) => updateField('propertyType', e.target.value)}
                onBlur={() => handleBlur('propertyType')}
                aria-invalid={Boolean(errors.propertyType)}
                aria-describedby={errors.propertyType ? 'err-propertyType' : undefined}
                className={inputClasses(Boolean(errors.propertyType))}
              >
                <option value="">Select property type</option>
                {PROPERTY_TYPES.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              <FieldError id="err-propertyType" message={errors.propertyType} />
            </div>

            {/* City */}
            <div>
              <FieldLabel htmlFor="sv-city" required>City</FieldLabel>
              <input
                id="sv-city"
                name="city"
                type="text"
                autoComplete="address-level2"
                required
                maxLength={FIELD_LIMITS.cityMax}
                placeholder="e.g. Coimbatore"
                value={form.city}
                onChange={(e) => updateField('city', e.target.value)}
                onBlur={() => handleBlur('city')}
                aria-invalid={Boolean(errors.city)}
                aria-describedby={errors.city ? 'err-city' : undefined}
                className={inputClasses(Boolean(errors.city))}
              />
              <FieldError id="err-city" message={errors.city} />
            </div>

            {/* Pincode */}
            <div>
              <FieldLabel htmlFor="sv-pincode" required>Pincode</FieldLabel>
              <input
                id="sv-pincode"
                name="pincode"
                type="text"
                inputMode="numeric"
                autoComplete="postal-code"
                required
                maxLength={6}
                placeholder="e.g. 641001"
                value={form.pincode}
                onChange={(e) => updateField('pincode', e.target.value)}
                onBlur={() => handleBlur('pincode')}
                aria-invalid={Boolean(errors.pincode)}
                aria-describedby={errors.pincode ? 'err-pincode' : undefined}
                className={inputClasses(Boolean(errors.pincode))}
              />
              <FieldError id="err-pincode" message={errors.pincode} />
            </div>

            {/* Property Location / Full Address */}
            <div className="md:col-span-3">
              <FieldLabel htmlFor="sv-propertyAddress" required>
                Property Location / Full Address
              </FieldLabel>
              <textarea
                id="sv-propertyAddress"
                name="propertyAddress"
                rows={2}
                autoComplete="street-address"
                required
                maxLength={FIELD_LIMITS.addressMax}
                placeholder="Flat/Door No., Building or Community name, Street, Locality & Landmark"
                value={form.propertyAddress}
                onChange={(e) => updateField('propertyAddress', e.target.value)}
                onBlur={() => handleBlur('propertyAddress')}
                aria-invalid={Boolean(errors.propertyAddress)}
                aria-describedby={errors.propertyAddress ? 'err-propertyAddress' : undefined}
                className={inputClasses(Boolean(errors.propertyAddress))}
              />
              <FieldError id="err-propertyAddress" message={errors.propertyAddress} />
            </div>
          </div>
        </section>

        {/* ══ 03. INTERIOR REQUIREMENTS ══════════════════════════════════════ */}
        <section className="border-t border-obsidian/10 pt-9" aria-label="Interior Requirements">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
            <div>
              <div className="flex items-center gap-3 mb-1.5">
                <span className="micro-label text-amber">03</span>
                <span className="w-6 h-px bg-amber/50" />
                <h3 className="font-display font-bold text-base md:text-lg text-obsidian tracking-tight">
                  Interior Requirements <span className="text-amber">*</span>
                </h3>
              </div>
              <p className="text-xs text-stone">
                Type of Interior Work — select all spaces or scopes you want designed.
              </p>
            </div>
            <span className="micro-label bg-alabaster px-3 py-1.5 border border-obsidian/10 text-obsidian">
              {form.interiorWorkTypes.length > 0
                ? `${form.interiorWorkTypes.length} selected`
                : 'Multi-select'}
            </span>
          </div>

          <div
            id="sv-interiorWorkTypes"
            tabIndex={-1}
            role="group"
            aria-label="Type of Interior Work"
            aria-describedby={errors.interiorWorkTypes ? 'err-interiorWorkTypes' : undefined}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 focus:outline-none"
          >
            {INTERIOR_WORK_TYPES.map((workType) => {
              const checked = form.interiorWorkTypes.includes(workType);
              return (
                <label
                  key={workType}
                  className={`flex items-center justify-between gap-3 px-4 py-3 border cursor-pointer
                    select-none transition-all duration-200 min-h-[46px]
                    ${checked
                      ? 'bg-obsidian text-white border-obsidian'
                      : 'bg-white text-obsidian border-obsidian/15 hover:border-amber'
                    }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleWorkType(workType)}
                    className="sr-only"
                  />
                  <span className="text-xs sm:text-sm font-medium leading-snug">
                    {workType}
                  </span>
                  <span
                    className={`w-5 h-5 shrink-0 flex items-center justify-center border transition-colors
                      ${checked
                        ? 'bg-amber border-amber text-white'
                        : 'border-obsidian/25 bg-white text-transparent'
                      }`}
                    aria-hidden="true"
                  >
                    <Check size={12} strokeWidth={3} />
                  </span>
                </label>
              );
            })}
          </div>
          <FieldError id="err-interiorWorkTypes" message={errors.interiorWorkTypes} />
        </section>

        {/* ══ 04. PROPERTY DETAILS ═══════════════════════════════════════════ */}
        <section className="border-t border-obsidian/10 pt-9" aria-label="Property Details">
          <SectionTitle
            num="04"
            title="Property Details"
            subtitle="Helps us prepare accurate material references and ballpark estimates."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Approximate Property Size */}
            <div>
              <FieldLabel htmlFor="sv-propertySizeSqFt" optional>
                Approximate Size (sq. ft.)
              </FieldLabel>
              <input
                id="sv-propertySizeSqFt"
                name="propertySizeSqFt"
                type="number"
                inputMode="numeric"
                min={FIELD_LIMITS.propertySizeMin}
                max={FIELD_LIMITS.propertySizeMax}
                placeholder="e.g. 1450"
                value={form.propertySizeSqFt}
                onChange={(e) => updateField('propertySizeSqFt', e.target.value)}
                onBlur={() => handleBlur('propertySizeSqFt')}
                aria-invalid={Boolean(errors.propertySizeSqFt)}
                aria-describedby={errors.propertySizeSqFt ? 'err-propertySizeSqFt' : undefined}
                className={inputClasses(Boolean(errors.propertySizeSqFt))}
              />
              <FieldError id="err-propertySizeSqFt" message={errors.propertySizeSqFt} />
            </div>

            {/* Number of Bedrooms */}
            <div>
              <FieldLabel htmlFor="sv-bedrooms" optional>
                Number of Bedrooms
              </FieldLabel>
              <select
                id="sv-bedrooms"
                name="bedrooms"
                value={form.bedrooms}
                onChange={(e) => updateField('bedrooms', e.target.value)}
                onBlur={() => handleBlur('bedrooms')}
                aria-invalid={Boolean(errors.bedrooms)}
                aria-describedby={errors.bedrooms ? 'err-bedrooms' : undefined}
                className={inputClasses(Boolean(errors.bedrooms))}
              >
                <option value="">Select bedrooms (optional)</option>
                {BEDROOM_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              <FieldError id="err-bedrooms" message={errors.bedrooms} />
            </div>

            {/* Project Budget */}
            <div>
              <FieldLabel htmlFor="sv-budget" required>Project Budget</FieldLabel>
              <select
                id="sv-budget"
                name="budget"
                required
                value={form.budget}
                onChange={(e) => updateField('budget', e.target.value)}
                onBlur={() => handleBlur('budget')}
                aria-invalid={Boolean(errors.budget)}
                aria-describedby={errors.budget ? 'err-budget' : undefined}
                className={inputClasses(Boolean(errors.budget))}
              >
                <option value="">Select project budget</option>
                {BUDGET_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              <FieldError id="err-budget" message={errors.budget} />
            </div>
          </div>
        </section>

        {/* ══ 05. SITE VISIT PREFERENCES ═════════════════════════════════════ */}
        <section className="border-t border-obsidian/10 pt-9" aria-label="Site Visit Preferences">
          <SectionTitle
            num="05"
            title="Site Visit Preferences"
            subtitle="Choose a convenient date and time window for our designer to visit."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Preferred Visit Date */}
            <div className="lg:col-span-4">
              <FieldLabel htmlFor="sv-preferredDate" required>Preferred Visit Date</FieldLabel>
              <div className="relative">
                <input
                  id="sv-preferredDate"
                  name="preferredDate"
                  type="date"
                  required
                  min={todayIso}
                  max={maxDateIso}
                  value={form.preferredDate}
                  onChange={(e) => updateField('preferredDate', e.target.value)}
                  onBlur={() => handleBlur('preferredDate')}
                  aria-invalid={Boolean(errors.preferredDate)}
                  aria-describedby={errors.preferredDate ? 'err-preferredDate' : undefined}
                  className={inputClasses(Boolean(errors.preferredDate))}
                />
              </div>
              <p className="mt-1.5 text-[11px] text-stone/75 flex items-center gap-1.5">
                <Calendar size={12} className="text-amber shrink-0" />
                Monday – Saturday appointments
              </p>
              <FieldError id="err-preferredDate" message={errors.preferredDate} />
            </div>

            {/* Preferred Time Slot */}
            <div className="lg:col-span-8">
              <span className="block text-xs font-semibold tracking-wider uppercase text-obsidian mb-2">
                Preferred Time Slot <span className="text-amber">*</span>
              </span>
              <div
                id="sv-preferredTimeSlot"
                tabIndex={-1}
                role="radiogroup"
                aria-label="Preferred Time Slot"
                aria-describedby={errors.preferredTimeSlot ? 'err-preferredTimeSlot' : undefined}
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 focus:outline-none"
              >
                {TIME_SLOTS.map((slot) => {
                  const selected = form.preferredTimeSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => selectTimeSlot(slot)}
                      className={`flex items-center gap-2.5 px-3.5 py-3 border text-left transition-all duration-200 min-h-[46px]
                        ${selected
                          ? 'bg-obsidian text-white border-obsidian ring-1 ring-amber'
                          : 'bg-white text-obsidian border-obsidian/15 hover:border-amber'
                        }`}
                    >
                      <Clock
                        size={14}
                        className={`shrink-0 ${selected ? 'text-amber' : 'text-stone'}`}
                      />
                      <span className="text-xs font-semibold">{slot}</span>
                    </button>
                  );
                })}
              </div>
              <FieldError id="err-preferredTimeSlot" message={errors.preferredTimeSlot} />
            </div>

            {/* Additional Requirements / Message */}
            <div className="lg:col-span-12">
              <div className="flex items-center justify-between gap-2">
                <FieldLabel htmlFor="sv-additionalMessage" optional>
                  Additional Requirements / Message
                </FieldLabel>
                <span className="text-[11px] text-stone/70 mb-2">
                  {form.additionalMessage.length} / {FIELD_LIMITS.additionalMessageMax}
                </span>
              </div>
              <textarea
                id="sv-additionalMessage"
                name="additionalMessage"
                rows={3}
                maxLength={FIELD_LIMITS.additionalMessageMax}
                placeholder="Share handover dates, floorplan availability, preferred style (e.g., Japandi, Minimalist), or gated access notes..."
                value={form.additionalMessage}
                onChange={(e) => updateField('additionalMessage', e.target.value)}
                onBlur={() => handleBlur('additionalMessage')}
                aria-invalid={Boolean(errors.additionalMessage)}
                aria-describedby={errors.additionalMessage ? 'err-additionalMessage' : undefined}
                className={inputClasses(Boolean(errors.additionalMessage))}
              />
              <FieldError id="err-additionalMessage" message={errors.additionalMessage} />
            </div>
          </div>
        </section>
      </div>

      {/* ── Submit bar ────────────────────────────────────────────────────── */}
      <div className="border-t border-obsidian/10 mt-10 pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <p className="text-xs text-stone leading-relaxed max-w-md">
          100% free visit · No obligation · Detailed quotation within 48 hours after site inspection.
        </p>

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-amber justify-center px-8 py-4 min-h-[48px] disabled:opacity-65 disabled:cursor-not-allowed disabled:hover:translate-y-0"
        >
          {isSubmitting ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Confirming Site Visit...
            </>
          ) : (
            <>
              Confirm Site Visit <ArrowRight size={15} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
