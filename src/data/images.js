// ─────────────────────────────────────────────────────────────────────────────
// Centralised I Square Spaces Client Photography Configuration
// Optimized 1600px WebP assets sourced exclusively from local client photos
// in /public/images/ (preserving aspect ratio, lazy-loaded below the fold).
// ─────────────────────────────────────────────────────────────────────────────

export const SITE_IMAGES = {
  bedroom: {
    marbleWardrobe:  '/images/bedroom/bedroom-1.webp',
    slidingWardrobe: '/images/bedroom/bedroom-2.webp',
  },
  kitchen: {
    charcoalModular: '/images/kitchen/kitchen-1.webp',
    vanityNook:      '/images/kitchen/kitchen-2.webp',
    twoToneMarble:   '/images/kitchen/kitchen-3.webp',
    louverWindow:    '/images/kitchen/kitchen-4.webp',
  },
  livingRoom: {
    flutedMedia:     '/images/living-room/living-1.webp',
    staircaseHall:   '/images/living-room/living-2.webp',
    walnutConsole:   '/images/living-room/living-3.webp',
    tvShowcase:      '/images/living-room/living-4.webp',
  },
};

// ── Hero slides ───────────────────────────────────────────────────────────────
export const HERO_IMAGES = [
  {
    src: SITE_IMAGES.livingRoom.tvShowcase,
    alt: 'I Square Spaces — bespoke walnut fluted TV unit and living hall',
    headline: ['Designing Spaces.', 'Defining Lives.'],
    sub: 'Where refined aesthetics meet purposeful function.',
  },
  {
    src: SITE_IMAGES.kitchen.charcoalModular,
    alt: 'I Square Spaces — matte charcoal modular kitchen with warm cove lighting',
    headline: ['Every Detail', 'Intentionally Crafted.'],
    sub: 'Kitchens and living spaces designed for the way you live.',
  },
  {
    src: SITE_IMAGES.bedroom.marbleWardrobe,
    alt: 'I Square Spaces — backlit marble-veined custom bedroom wardrobe',
    headline: ['Spaces That', 'Inspire Excellence.'],
    sub: 'Thoughtful wardrobes, living halls and bedrooms built to endure.',
  },
];

// ── Mission / Who We Are thumbnails ──────────────────────────────────────────
export const MISSION_IMAGES = [
  {
    src: SITE_IMAGES.livingRoom.walnutConsole,
    alt: 'Custom fluted walnut console niche and slatted wooden louver detail by I Square Spaces',
  },
  {
    src: SITE_IMAGES.kitchen.vanityNook,
    alt: 'Backlit fluted black-and-gold vanity nook crafted by I Square Spaces',
  },
];

// ── Featured projects on Homepage (synced IDs with PROJECTS in config.js) ─────
export const HOME_PROJECTS = [
  {
    id: 'p1',
    title: 'Fluted Timber Living & TV Wall',
    category: 'Living Room',
    style: 'Warm Timber',
    area: 'Custom Millwork',
    year: 'Featured',
    image: SITE_IMAGES.livingRoom.tvShowcase,
    featured: true,
  },
  {
    id: 'p2',
    title: 'Matte Charcoal Modular Kitchen',
    category: 'Kitchen',
    style: 'Modular',
    area: 'L-Shaped Layout',
    year: 'Featured',
    image: SITE_IMAGES.kitchen.charcoalModular,
    featured: true,
  },
  {
    id: 'p3',
    title: 'Marble-Veined Open Wardrobe Suite',
    category: 'Bedroom',
    style: 'Bespoke Storage',
    area: 'LED Lit Joinery',
    year: 'Featured',
    image: SITE_IMAGES.bedroom.marbleWardrobe,
    featured: true,
  },
  {
    id: 'p4',
    title: 'Illuminated Staircase & Media Hall',
    category: 'Living Room',
    style: 'Contemporary',
    area: 'Duplex Living',
    year: 'Featured',
    image: SITE_IMAGES.livingRoom.staircaseHall,
    featured: true,
  },
];

// ── Style selector data ───────────────────────────────────────────────────────
export const STYLE_FILTERS = [
  {
    id: 'all',
    label: 'All Styles',
    category: 'All',
    tag: '8 Featured Works',
    image: SITE_IMAGES.livingRoom.tvShowcase,
    desc: 'Our completed residential portfolio — tailored living rooms, kitchens and wardrobes.',
  },
  {
    id: 'bohemian',
    label: 'Bohemian',
    category: 'Living Room',
    tag: 'Warm Timber · Brass',
    image: SITE_IMAGES.livingRoom.walnutConsole,
    desc: 'Warm walnut textures, slatted wooden louvers, organic greenery and brass accents.',
  },
  {
    id: 'scandinavian',
    label: 'Scandinavian',
    category: 'Bedroom',
    tag: 'Light Wood · Daylight',
    image: SITE_IMAGES.bedroom.marbleWardrobe,
    desc: 'Light cream tones, clean lines, natural daylight and clutter-free storage.',
  },
  {
    id: 'industrial',
    label: 'Industrial',
    category: 'Kitchen',
    tag: 'Matte Charcoal · Stone',
    image: SITE_IMAGES.kitchen.charcoalModular,
    desc: 'Matte charcoal cabinetry, dark granite counters, frosted glass and exposed contrast.',
  },
  {
    id: 'japandi',
    label: 'Japandi',
    category: 'Living Room',
    tag: 'Fluted Joinery · Warm Light',
    image: SITE_IMAGES.livingRoom.flutedMedia,
    desc: 'Vertical fluted panelling, serene warm sconces and restrained floating joinery.',
  },
];

// ── Page-level imagery across inner routes & homepage CTA ─────────────────────
export const PAGE_IMAGES = {
  homeCtaBg: SITE_IMAGES.kitchen.twoToneMarble,
  about: {
    hero:  SITE_IMAGES.livingRoom.walnutConsole,
    story: SITE_IMAGES.livingRoom.flutedMedia,
  },
  services: {
    hero: SITE_IMAGES.kitchen.twoToneMarble,
    items: [
      SITE_IMAGES.livingRoom.tvShowcase,     // Residential Interior Design
      SITE_IMAGES.livingRoom.flutedMedia,    // Commercial / Studio Clean Joinery
      SITE_IMAGES.kitchen.louverWindow,      // Modular Kitchen Design
      SITE_IMAGES.bedroom.slidingWardrobe,   // Bedroom & Living Room Design
      SITE_IMAGES.livingRoom.staircaseHall,  // Complete Home Interiors
    ],
  },
  projectsHero: SITE_IMAGES.bedroom.marbleWardrobe,
  training: {
    hero:   SITE_IMAGES.livingRoom.flutedMedia,
    studio: SITE_IMAGES.kitchen.twoToneMarble,
    detail: SITE_IMAGES.bedroom.marbleWardrobe,
  },
  siteVisit: {
    hero:  SITE_IMAGES.kitchen.louverWindow,
    visit: SITE_IMAGES.livingRoom.walnutConsole,
  },
  contactHero: SITE_IMAGES.kitchen.vanityNook,
};

// ── Design process steps ──────────────────────────────────────────────────────
export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Initial Consultation',
    desc: 'A detailed conversation to understand your vision, lifestyle, budget and timeline.',
    icon: 'MessageSquare',
  },
  {
    step: '02',
    title: 'Concept & Design',
    desc: 'Space plans, mood boards and 3D visualisations tailored to your brief.',
    icon: 'PenTool',
  },
  {
    step: '03',
    title: 'Material Selection',
    desc: 'We guide you through material, finish and furniture selections — clear, curated options.',
    icon: 'Palette',
  },
  {
    step: '04',
    title: 'Execution',
    desc: 'Trusted craftspeople bring the design to life with precision and care.',
    icon: 'Hammer',
  },
  {
    step: '05',
    title: 'Handover',
    desc: 'A walkthrough of the finished space with post-project support.',
    icon: 'Key',
  },
];

// ── Testimonials (populate only with verified client reviews before enabling) ─
export const TESTIMONIALS = [];

// ── Partners ──────────────────────────────────────────────────────────────────
export const PARTNERS = [
  { id: 'hafele',   name: 'Häfele' },
  { id: 'hettich',  name: 'Hettich' },
  { id: 'asian',    name: 'Asian Paints' },
  { id: 'kajaria',  name: 'Kajaria' },
  { id: 'greenply', name: 'Greenply' },
  { id: 'fevicol',  name: 'Fevicol' },
];

// ── FAQ ───────────────────────────────────────────────────────────────────────
export const FAQ_ITEMS = [
  {
    id: '01',
    question: 'How long does a typical interior design project take?',
    answer: 'Timelines vary by scope. A single-room redesign may take 2–7 days, while a complete home project can span 15–30 days. During our initial consultation we provide a detailed project timeline specific to your space.',
  },
  {
    id: '02',
    question: 'Do you offer a fixed-price package or charge per hour?',
    answer: 'We work on a project-fee model — you receive a transparent, all-inclusive quotation before any work begins. There are no hidden hourly charges, so you can plan your investment with confidence.',
  },
  {
    id: '03',
    question: 'Can you work within a specific budget?',
    answer: 'Absolutely. Good design is about making the most of your budget, not exceeding it. We start every project by understanding your financial comfort zone and curate materials and furnishings accordingly.',
  },
  {
    id: '04',
    question: 'Do you offer an interior design training programme?',
    answer: 'Yes — I Square Spaces runs a professional interior design training programme covering space planning, 3D visualisation (AutoCAD, SketchUp), material knowledge and site practice. Visit our Training page to learn more.',
  },
];
