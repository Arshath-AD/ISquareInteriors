import {
  PROPERTY_TYPES,
  INTERIOR_WORK_TYPES,
  BEDROOM_OPTIONS,
  BUDGET_OPTIONS,
  TIME_SLOTS,
  FIELD_LIMITS,
} from '../data/siteVisitOptions.js';

const EMAIL_RE = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i;
const PINCODE_RE = /^[1-9]\d{5}$/;
const ISO_DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
const PHONE_CHARS_RE = /^[+]?[\d\s\-()]+$/;

function stripControlChars(str, { replaceWith = '', allowNewline = false } = {}) {
  let out = '';
  for (let i = 0; i < str.length; i += 1) {
    const code = str.charCodeAt(i);
    const isCtrl = (code >= 0 && code <= 31) || code === 127;
    if (isCtrl) {
      if (allowNewline && code === 10) {
        out += '\n';
      } else if (replaceWith) {
        out += replaceWith;
      }
    } else {
      out += str[i];
    }
  }
  return out;
}

/**
 * Remove control characters and normalize single-line text.
 */
export function sanitizeSingleLine(value, maxLen = 250) {
  if (typeof value !== 'string') return '';
  return stripControlChars(value, { replaceWith: ' ' })
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

/**
 * Remove unsafe control characters while preserving user line breaks.
 */
export function sanitizeMultiline(value, maxLen = 1500) {
  if (typeof value !== 'string') return '';
  const normalized = value.replace(/\r\n?/g, '\n');
  return stripControlChars(normalized, { allowNewline: true })
    .trim()
    .slice(0, maxLen);
}

/**
 * Return today's date in YYYY-MM-DD for the given IANA time zone (defaults to IST).
 */
export function getTodayIsoDate(timeZone = 'Asia/Kolkata') {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

/**
 * Add days to a YYYY-MM-DD string and return YYYY-MM-DD.
 */
export function addDaysIsoDate(isoDate, days) {
  const match = ISO_DATE_RE.exec(isoDate);
  if (!match) return isoDate;
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

/**
 * Validate a phone number (Indian mobile/landline or + international E.164).
 */
export function validatePhoneNumber(rawValue, { required = true, label = 'phone number' } = {}) {
  const cleaned = sanitizeSingleLine(rawValue, 30);
  if (!cleaned) {
    return required
      ? { valid: false, value: '', digits: '', error: `Please enter your ${label}.` }
      : { valid: true, value: '', digits: '', error: null };
  }

  if (!PHONE_CHARS_RE.test(cleaned)) {
    return {
      valid: false,
      value: cleaned,
      digits: '',
      error: `Please enter a valid ${label} (digits only, with optional + country code).`,
    };
  }

  const hasPlus = cleaned.startsWith('+');
  const digits = cleaned.replace(/\D/g, '');

  const minDigits = hasPlus ? 8 : 10;
  const maxDigits = 15;
  if (digits.length < minDigits || digits.length > maxDigits) {
    return {
      valid: false,
      value: cleaned,
      digits,
      error: `Please enter a valid 10-digit ${label} (or include country code).`,
    };
  }

  // Indian 10-digit mobile without leading 0 or + country code should start with 6-9
  if (!hasPlus && digits.length === 10 && !/^[6-9]/.test(digits)) {
    return {
      valid: false,
      value: cleaned,
      digits,
      error: `Please enter a valid 10-digit mobile number starting with 6–9 (or include + country code).`,
    };
  }

  // Reject trivially invalid repeated/dummy sequences
  if (/^(\d)\1+$/.test(digits) || digits === '1234567890' || digits === '0123456789') {
    return {
      valid: false,
      value: cleaned,
      digits,
      error: `Please enter a real ${label}.`,
    };
  }

  return { valid: true, value: cleaned, digits, error: null };
}

/**
 * Check whether an ISO YYYY-MM-DD string corresponds to a real calendar date.
 */
function isRealCalendarDate(isoDate) {
  const match = ISO_DATE_RE.exec(isoDate);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const d = new Date(Date.UTC(year, month - 1, day));
  return (
    d.getUTCFullYear() === year &&
    d.getUTCMonth() === month - 1 &&
    d.getUTCDate() === day
  );
}

/**
 * Validate and sanitize a full site visit booking payload.
 * Used identically by both the React booking form and the Express/Node API.
 */
export function validateSiteVisitPayload(rawPayload, options = {}) {
  const payload = rawPayload && typeof rawPayload === 'object' && !Array.isArray(rawPayload)
    ? rawPayload
    : {};

  // Spam honeypot detection (invisible field; real users leave blank)
  const honeypot = sanitizeSingleLine(payload.website ?? '', 200);
  if (honeypot.length > 0) {
    return { valid: false, isSpam: true, errors: {}, data: null };
  }

  const todayIso = options.todayIso || getTodayIsoDate();
  const maxDateIso = addDaysIsoDate(todayIso, FIELD_LIMITS.maxDaysAhead);
  const errors = {};

  // 1. Personal Information
  const fullName = sanitizeSingleLine(payload.fullName, FIELD_LIMITS.fullNameMax + 20);
  if (!fullName) {
    errors.fullName = 'Please enter your full name.';
  } else if (fullName.length < FIELD_LIMITS.fullNameMin) {
    errors.fullName = `Full name must be at least ${FIELD_LIMITS.fullNameMin} characters.`;
  } else if (fullName.length > FIELD_LIMITS.fullNameMax) {
    errors.fullName = `Full name must be under ${FIELD_LIMITS.fullNameMax} characters.`;
  }

  const mobileCheck = validatePhoneNumber(payload.mobileNumber, {
    required: true,
    label: 'mobile number',
  });
  if (!mobileCheck.valid) {
    errors.mobileNumber = mobileCheck.error;
  }

  const rawEmail = typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : '';
  const email = stripControlChars(rawEmail);
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (
    email.length > FIELD_LIMITS.emailMax ||
    /\s/.test(email) ||
    !EMAIL_RE.test(email)
  ) {
    errors.email = 'Please enter a valid email address.';
  }

  const whatsappCheck = validatePhoneNumber(payload.whatsappNumber, {
    required: false,
    label: 'WhatsApp number',
  });
  if (!whatsappCheck.valid) {
    errors.whatsappNumber = whatsappCheck.error;
  }

  // 2. Property Information
  const propertyType = sanitizeSingleLine(payload.propertyType, 60);
  if (!propertyType) {
    errors.propertyType = 'Please select a property type.';
  } else if (!PROPERTY_TYPES.includes(propertyType)) {
    errors.propertyType = 'Please select a valid property type.';
  }

  const propertyAddress = sanitizeSingleLine(payload.propertyAddress, FIELD_LIMITS.addressMax + 20);
  if (!propertyAddress) {
    errors.propertyAddress = 'Please enter the property location / full address.';
  } else if (propertyAddress.length < FIELD_LIMITS.addressMin) {
    errors.propertyAddress = `Address must be at least ${FIELD_LIMITS.addressMin} characters.`;
  } else if (propertyAddress.length > FIELD_LIMITS.addressMax) {
    errors.propertyAddress = `Address must be under ${FIELD_LIMITS.addressMax} characters.`;
  }

  const city = sanitizeSingleLine(payload.city, FIELD_LIMITS.cityMax + 20);
  if (!city) {
    errors.city = 'Please enter your city.';
  } else if (city.length < FIELD_LIMITS.cityMin || !/[a-zA-Z]/.test(city)) {
    errors.city = 'Please enter a valid city name.';
  } else if (city.length > FIELD_LIMITS.cityMax) {
    errors.city = `City name must be under ${FIELD_LIMITS.cityMax} characters.`;
  }

  const rawPincode = sanitizeSingleLine(payload.pincode, 20);
  const pincode = rawPincode.replace(/\s+/g, '');
  if (!pincode) {
    errors.pincode = 'Please enter your 6-digit pincode.';
  } else if (!PINCODE_RE.test(pincode)) {
    errors.pincode = 'Please enter a valid 6-digit Indian pincode.';
  }

  // 3. Interior Requirements
  const rawWorkTypes = Array.isArray(payload.interiorWorkTypes) ? payload.interiorWorkTypes : [];
  const sanitizedWorkTypes = rawWorkTypes.map((item) => sanitizeSingleLine(item, 80));
  const hasInvalidWorkType = sanitizedWorkTypes.some((item) => !INTERIOR_WORK_TYPES.includes(item));
  const interiorWorkTypes = Array.from(
    new Set(sanitizedWorkTypes.filter((item) => INTERIOR_WORK_TYPES.includes(item))),
  );
  if (rawWorkTypes.length > 0 && hasInvalidWorkType) {
    errors.interiorWorkTypes = 'One or more selected interior work types are invalid.';
  } else if (interiorWorkTypes.length === 0) {
    errors.interiorWorkTypes = 'Please select at least one type of interior work.';
  }

  // 4. Property Details
  const rawSize = payload.propertySizeSqFt === null || payload.propertySizeSqFt === undefined
    ? ''
    : sanitizeSingleLine(String(payload.propertySizeSqFt), 20).replace(/,/g, '');
  let propertySizeSqFt = '';
  if (rawSize !== '') {
    const parsedSize = Number(rawSize);
    if (
      !Number.isFinite(parsedSize) ||
      parsedSize < FIELD_LIMITS.propertySizeMin ||
      parsedSize > FIELD_LIMITS.propertySizeMax
    ) {
      errors.propertySizeSqFt = `Enter an approximate area between ${FIELD_LIMITS.propertySizeMin} and ${FIELD_LIMITS.propertySizeMax.toLocaleString('en-IN')} sq. ft.`;
    } else {
      propertySizeSqFt = String(Math.round(parsedSize));
    }
  }

  const bedrooms = sanitizeSingleLine(payload.bedrooms, 40);
  if (bedrooms && !BEDROOM_OPTIONS.includes(bedrooms)) {
    errors.bedrooms = 'Please choose a valid bedroom option.';
  }

  const budget = sanitizeSingleLine(payload.budget, 60);
  if (!budget) {
    errors.budget = 'Please select your estimated project budget.';
  } else if (!BUDGET_OPTIONS.includes(budget)) {
    errors.budget = 'Please select a valid budget range.';
  }

  // 5. Site Visit Preferences
  const preferredDate = sanitizeSingleLine(payload.preferredDate, 20);
  if (!preferredDate) {
    errors.preferredDate = 'Please select your preferred visit date.';
  } else if (!isRealCalendarDate(preferredDate)) {
    errors.preferredDate = 'Please choose a valid visit date.';
  } else if (preferredDate < todayIso) {
    errors.preferredDate = 'Visit date cannot be in the past.';
  } else if (preferredDate > maxDateIso) {
    errors.preferredDate = 'Please choose a visit date within the next 12 months.';
  }

  const preferredTimeSlot = sanitizeSingleLine(payload.preferredTimeSlot, 60);
  if (!preferredTimeSlot) {
    errors.preferredTimeSlot = 'Please select a preferred time slot.';
  } else if (!TIME_SLOTS.includes(preferredTimeSlot)) {
    errors.preferredTimeSlot = 'Please select a valid time slot.';
  }

  const rawMsg = typeof payload.additionalMessage === 'string' ? payload.additionalMessage : '';
  const additionalMessage = sanitizeMultiline(rawMsg, FIELD_LIMITS.additionalMessageMax + 50);
  if (additionalMessage.length > FIELD_LIMITS.additionalMessageMax) {
    errors.additionalMessage = `Additional message must be under ${FIELD_LIMITS.additionalMessageMax} characters.`;
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, isSpam: false, errors, data: null };
  }

  return {
    valid: true,
    isSpam: false,
    errors: {},
    data: {
      fullName: fullName.slice(0, FIELD_LIMITS.fullNameMax),
      mobileNumber: mobileCheck.value,
      mobileDigits: mobileCheck.digits,
      email,
      whatsappNumber: whatsappCheck.value,
      propertyType,
      propertyAddress: propertyAddress.slice(0, FIELD_LIMITS.addressMax),
      city: city.slice(0, FIELD_LIMITS.cityMax),
      pincode,
      interiorWorkTypes,
      propertySizeSqFt,
      bedrooms,
      budget,
      preferredDate,
      preferredTimeSlot,
      additionalMessage: additionalMessage.slice(0, FIELD_LIMITS.additionalMessageMax),
    },
  };
}
