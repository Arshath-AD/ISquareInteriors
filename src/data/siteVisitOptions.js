// ─────────────────────────────────────────────────────────────────────────────
// Shared Site Visit Booking options & limits
// Imported by both the React frontend form and the Node backend validator.
// Keep pure ESM with zero DOM or Node-specific imports.
// ─────────────────────────────────────────────────────────────────────────────

export const PROPERTY_TYPES = [
  'Apartment',
  'Independent House',
  'Villa',
  'Commercial Space',
  'Other',
];

export const INTERIOR_WORK_TYPES = [
  'Complete Home Interiors',
  'Modular Kitchen',
  'Wardrobe',
  'TV Unit',
  'Bedroom Interiors',
  'Living Room',
  'Pooja Unit',
  'False Ceiling',
  'Office Interiors',
  'Other',
];

export const BEDROOM_OPTIONS = [
  'Studio / 1 RK',
  '1 Bedroom',
  '2 Bedrooms',
  '3 Bedrooms',
  '4 Bedrooms',
  '5+ Bedrooms',
  'Not Applicable',
];

export const BUDGET_OPTIONS = [
  'Below ₹2 Lakhs',
  '₹2–5 Lakhs',
  '₹5–10 Lakhs',
  '₹10–15 Lakhs',
  '₹15–25 Lakhs',
  'Above ₹25 Lakhs',
  'Not Decided',
];

export const TIME_SLOTS = [
  '10:00 AM – 11:30 AM',
  '11:30 AM – 01:00 PM',
  '02:00 PM – 03:30 PM',
  '03:30 PM – 05:00 PM',
  '05:00 PM – 06:30 PM',
];

export const FIELD_LIMITS = {
  fullNameMin: 2,
  fullNameMax: 100,
  emailMax: 254,
  addressMin: 5,
  addressMax: 350,
  cityMin: 2,
  cityMax: 80,
  additionalMessageMax: 1500,
  propertySizeMin: 50,
  propertySizeMax: 1000000,
  maxDaysAhead: 365,
};
