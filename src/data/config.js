// ─────────────────────────────────────────────────────────────────────────────
// Central business data & configuration  (retained + extended for new palette)
// ─────────────────────────────────────────────────────────────────────────────
import { SITE_IMAGES } from './images.js';

const ENV_PRIMARY_PHONE =
  (import.meta.env && import.meta.env.VITE_PRIMARY_PHONE) ||
  (typeof process !== 'undefined' && process.env
    ? process.env.VITE_PRIMARY_PHONE || process.env.PRIMARY_PHONE || process.env.primaryPhone
    : '') ||
  null;

const ENV_SECONDARY_PHONE =
  (import.meta.env && import.meta.env.VITE_SECONDARY_PHONE) ||
  (typeof process !== 'undefined' && process.env
    ? process.env.VITE_SECONDARY_PHONE || process.env.SECONDARY_PHONE || process.env.secondaryPhone
    : '') ||
  null;

const ENV_TRAINING_FORM_URL =
  (import.meta.env && import.meta.env.VITE_TRAINING_FORM_URL) || null;

export const BUSINESS = {
  name: 'I Square Spaces',
  tagline: 'Designing Spaces. Defining Lives.',
  shortDesc: 'A professional interior design and training studio crafting elegant, functional spaces for homes and businesses across India.',
  // Official phone numbers & training application form loaded via Vite public env vars
  primaryPhone: ENV_PRIMARY_PHONE,
  secondaryPhone: ENV_SECONDARY_PHONE,
  trainingFormUrl: ENV_TRAINING_FORM_URL,
  email: 'isquarespacespvt@gmail.com',
  address: null,
  whatsapp: null,
  social: {
    instagram: 'https://www.instagram.com/Isquarespaces',
    facebook: 'https://www.facebook.com/share/1FgTGiQsSc/',
    youtube: 'https://www.youtube.com/@isqaurespaces',
    linkedin: null,
  },
  siteUrl: 'https://isquarespaces.com',
};

export const SOCIAL_PLATFORMS = [
  { key: 'instagram', label: 'Instagram' },
  { key: 'facebook', label: 'Facebook' },
  { key: 'youtube', label: 'YouTube' },
  { key: 'linkedin', label: 'LinkedIn' },
];

const PENDING_PHONE_TOKENS = new Set(['pnum1', 'pnum2']);

export function hasConfiguredText(value) {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('[PLACEHOLDER')) return false;
  return !PENDING_PHONE_TOKENS.has(trimmed.toLowerCase());
}

export function toTelHref(phone) {
  return `tel:${String(phone).replace(/[^+\d]/g, '')}`;
}

export function getBusinessPhones() {
  return [
    { key: 'primary', label: 'Primary Phone', value: BUSINESS.primaryPhone },
    { key: 'secondary', label: 'Secondary Phone', value: BUSINESS.secondaryPhone },
  ]
    .filter((entry) => hasConfiguredText(entry.value))
    .map((entry) => ({
      ...entry,
      value: entry.value.trim(),
      href: toTelHref(entry.value.trim()),
    }));
}

export function getBusinessEmail() {
  return hasConfiguredText(BUSINESS.email) ? BUSINESS.email.trim() : null;
}

export function getBusinessAddress() {
  return hasConfiguredText(BUSINESS.address) ? BUSINESS.address.trim() : null;
}

export function getActiveSocials() {
  return SOCIAL_PLATFORMS
    .map((platform) => ({
      ...platform,
      url: BUSINESS.social?.[platform.key] || null,
    }))
    .filter((platform) => hasConfiguredText(platform.url));
}

export function getTrainingFormUrl(rawUrl = BUSINESS.trainingFormUrl) {
  if (!hasConfiguredText(rawUrl)) return null;
  const trimmed = rawUrl.trim();
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return trimmed;
    }
  } catch {
    return null;
  }
  return null;
}

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Projects', path: '/projects' },
  { label: 'Training', path: '/training' },
  { label: 'Site Visit', path: '/site-visit' },
  { label: 'Contact', path: '/contact' },
];

export const SERVICES = [
  {
    id: 'residential',
    title: 'Residential Interior Design',
    shortDesc: 'Transforming houses into cherished homes with personalised design that reflects your lifestyle.',
    icon: 'Home',
    features: ['Space planning & layout', 'Mood board & concept design', 'Material & finish selection', 'Furniture & décor curation', 'Complete project management'],
  },
  {
    id: 'commercial',
    title: 'Commercial Interior Design',
    shortDesc: 'Creating inspiring workplaces and commercial spaces that elevate brand identity and productivity.',
    icon: 'Building2',
    features: ['Brand-aligned design', 'Ergonomic workspace planning', 'Lighting & acoustics', 'Custom furniture solutions', 'Turnkey execution'],
  },
  {
    id: 'modular-kitchen',
    title: 'Modular Kitchen Design',
    shortDesc: 'Precision-crafted modular kitchens that balance aesthetics with everyday functionality.',
    icon: 'ChefHat',
    features: ['3D design visualisation', 'Premium cabinet systems', 'Countertop & backsplash selection', 'Appliance integration', 'Smart storage solutions'],
  },
  {
    id: 'bedroom-living',
    title: 'Bedroom & Living Room Design',
    shortDesc: 'Curated living and sleeping spaces designed for comfort, elegance and personal expression.',
    icon: 'Sofa',
    features: ['Custom wardrobe & storage', 'Upholstery & soft furnishings', 'Lighting design', 'False ceiling & wall panelling', 'Art & accessory styling'],
  },
  {
    id: 'complete-home',
    title: 'Complete Home Interiors',
    shortDesc: 'End-to-end interior solutions for new homes — from bare walls to fully finished, move-in-ready.',
    icon: 'KeyRound',
    features: ['Comprehensive space design', 'All room coordination', 'Turnkey delivery', 'Single point of contact', 'Post-handover support'],
  },
];

export const PROJECTS = [
  {
    id: 'p1',
    title: 'Fluted Timber Living & TV Wall',
    category: 'Living Room',
    location: 'Residential Interior',
    year: 'Completed',
    description: 'A tailored living room media wall pairing warm fluted walnut panelling, brass inlay trims, backlit shelves, and a curved floating wood-and-cream console.',
    tags: ['Living Room', 'TV Unit', 'Fluted Timber'],
    image: SITE_IMAGES.livingRoom.tvShowcase,
    featured: true,
  },
  {
    id: 'p2',
    title: 'Matte Charcoal Modular Kitchen',
    category: 'Kitchen',
    location: 'Residential Interior',
    year: 'Completed',
    description: 'An open-plan L-shaped matte charcoal modular kitchen with cove-lit slatted ceiling detail, marble-veined backsplash, black granite counters, and display partition.',
    tags: ['Modular Kitchen', 'Charcoal Finish', 'Cove Lighting'],
    image: SITE_IMAGES.kitchen.charcoalModular,
    featured: true,
  },
  {
    id: 'p3',
    title: 'Marble-Veined Open Wardrobe Suite',
    category: 'Bedroom',
    location: 'Residential Interior',
    year: 'Completed',
    description: 'Floor-to-ceiling marble-veined bedroom wardrobe featuring warm LED shelf illumination, glass hanging bay, pull-out accessory organisers, and deep drawers.',
    tags: ['Bedroom', 'Wardrobe', 'LED Joinery'],
    image: SITE_IMAGES.bedroom.marbleWardrobe,
    featured: true,
  },
  {
    id: 'p4',
    title: 'Illuminated Staircase & Media Hall',
    category: 'Living Room',
    location: 'Residential Interior',
    year: 'Completed',
    description: 'A bright duplex hall integrating warm LED step risers, custom under-stair timber storage, stainless steel railings, and a slatted walnut TV feature wall.',
    tags: ['Living Room', 'Staircase', 'Under-Stair Storage'],
    image: SITE_IMAGES.livingRoom.staircaseHall,
    featured: true,
  },
  {
    id: 'p5',
    title: 'Two-Tone Marble & Grid-Glass Kitchen',
    category: 'Kitchen',
    location: 'Residential Interior',
    year: 'Completed',
    description: 'Charcoal and warm cream modular cabinetry paired with veined grey-and-gold tile cladding, wired glass upper units, and seamless under-cabinet LED strips.',
    tags: ['Modular Kitchen', 'Two-Tone', 'Granite Counter'],
    image: SITE_IMAGES.kitchen.twoToneMarble,
    featured: false,
  },
  {
    id: 'p6',
    title: 'Charcoal Sliding Mirror Wardrobe',
    category: 'Bedroom',
    location: 'Residential Interior',
    year: 'Completed',
    description: 'Space-saving matte charcoal sliding wardrobe with integrated full-length mirror, copper-bronze recessed handles, and spacious overhead loft cabinets.',
    tags: ['Bedroom', 'Sliding Wardrobe', 'Loft Storage'],
    image: SITE_IMAGES.bedroom.slidingWardrobe,
    featured: false,
  },
  {
    id: 'p7',
    title: 'Black Marble & Timber Window Kitchen',
    category: 'Kitchen',
    location: 'Residential Interior',
    year: 'Completed',
    description: 'High-contrast black marble and cream laminate kitchen anchored by a warm wooden louvered window, mesh-glass loft storage, and continuous task lighting.',
    tags: ['Kitchen', 'Marble Laminate', 'Task Lighting'],
    image: SITE_IMAGES.kitchen.louverWindow,
    featured: false,
  },
  {
    id: 'p8',
    title: 'Minimalist Fluted Media Console',
    category: 'Living Room',
    location: 'Residential Interior',
    year: 'Completed',
    description: 'Clean vertical charcoal-wood fluted wall treatment accented with a dark stone panel, warm architectural sconce, and floating two-tone console drawers.',
    tags: ['Living Room', 'Wall Panelling', 'Minimalist'],
    image: SITE_IMAGES.livingRoom.flutedMedia,
    featured: false,
  },
];

export const PROJECT_CATEGORIES = ['All', 'Living Room', 'Kitchen', 'Bedroom'];

export const STATS = [
  { value: '300+', label: 'Projects Completed' },
  { value: '5+', label: 'Years of Experience' },
  { value: '100%', label: 'Client Satisfaction' },
  { value: '5', label: 'Design Specialisations' },
];

export const TRAINING_HIGHLIGHTS = [
  'Industry-relevant curriculum developed by practising designers',
  'Hands-on project work from day one',
  'Software training: AutoCAD, SketchUp & 3ds Max',
  'Site visits and industry exposure',
  'Placement guidance and portfolio development',
  'Flexible batch timings',
];

export const SITE_VISIT_STEPS = [
  { step: '01', title: 'Submit Your Request', desc: 'Fill in a brief about your space, project scope and preferred dates.' },
  { step: '02', title: 'Confirmation', desc: 'Our team will contact you within 24 hours to confirm your appointment.' },
  { step: '03', title: 'Site Visit', desc: 'A designer visits your space, takes measurements and discusses requirements.' },
  { step: '04', title: 'Free Quotation', desc: 'You receive a detailed, transparent quotation within 48 hours of the visit.' },
];
