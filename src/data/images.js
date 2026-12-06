// ─────────────────────────────────────────────────────────────────────────────
// Image configuration — centralised ImageKit-ready URLs
// Replace Unsplash placeholders with your ImageKit URLs when ready.
// Pattern: `${IK_BASE}/tr:w-1200,q-80/<path>`
// ─────────────────────────────────────────────────────────────────────────────

export const IK_BASE = 'https://ik.imagekit.io/isquarespaces'; // ← update with real IK endpoint

/** Helper: build ImageKit URL with transforms */
export function ikUrl(path, transforms = 'w-1200,q-80,f-auto') {
  return `${IK_BASE}/tr:${transforms}/${path}`;
}

// ── Hero slides ───────────────────────────────────────────────────────────────
export const HERO_IMAGES = [
  {
    src: '/Home/slideShowHome/1.png',
    alt: 'I Square Spaces — refined residential interior',
    headline: ['Designing Spaces.', 'Defining Lives.'],
    sub: 'Where refined aesthetics meet purposeful function.',
  },
  {
    src: '/Home/slideShowHome/2.jpeg',
    alt: 'I Square Spaces — crafted kitchen interior',
    headline: ['Every Detail', 'Intentionally Crafted.'],
    sub: 'Kitchens and living spaces designed for the way you live.',
  },
  {
    src: '/Home/slideShowHome/3.png',
    alt: 'I Square Spaces — inspiring commercial interior',
    headline: ['Spaces That', 'Inspire Excellence.'],
    sub: "Commercial interiors that communicate your brand's character.",
  },
];

// ── Mission / Who We Are thumbnails ──────────────────────────────────────────
export const MISSION_IMAGES = [
  { src: '/Home/WhoWeAre/1.PNG', alt: 'I Square Spaces studio — crafted detail' },
  { src: '/Home/WhoWeAre/2.jpeg', alt: 'I Square Spaces — residential project' },
];

// ── Featured projects ─────────────────────────────────────────────────────────
// image: use ikUrl('<path>') once ImageKit is configured
export const HOME_PROJECTS = [
  {
    id: 'p1',
    title: 'Modern Minimalist Living Room',
    category: 'Residential',
    style: 'Scandinavian',
    area: '1,200 sq ft',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&q=75&auto=format',
    featured: true,
  },
  {
    id: 'p2',
    title: 'Japandi Kitchen & Dining',
    category: 'Kitchen',
    style: 'Japandi',
    area: '480 sq ft',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=900&q=75&auto=format',
    featured: true,
  },
  {
    id: 'p3',
    title: 'Executive Office Interior',
    category: 'Commercial',
    style: 'Industrial',
    area: '3,000 sq ft',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&q=75&auto=format',
    featured: true,
  },
  {
    id: 'p4',
    title: 'Bohemian Master Bedroom',
    category: 'Residential',
    style: 'Bohemian',
    area: '320 sq ft',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=900&q=75&auto=format',
    featured: true,
  },
];

// ── Style selector data ───────────────────────────────────────────────────────
export const STYLE_FILTERS = [
  {
    id: 'all',
    label: 'All Styles',
    count: 24,
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=70&auto=format',
    desc: 'The complete portfolio — every project, every mood.',
  },
  {
    id: 'bohemian',
    label: 'Bohemian',
    count: 6,
    image: 'https://images.unsplash.com/photo-1522444195799-478538b28823?w=800&q=70&auto=format',
    desc: 'Layered textures, earthy tones and curated eclecticism.',
  },
  {
    id: 'scandinavian',
    label: 'Scandinavian',
    count: 7,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=70&auto=format',
    desc: 'Clean lines, natural light and functional simplicity.',
  },
  {
    id: 'industrial',
    label: 'Industrial',
    count: 5,
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=70&auto=format',
    desc: 'Raw materials, exposed structure and refined contrast.',
  },
  {
    id: 'japandi',
    label: 'Japandi',
    count: 6,
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=70&auto=format',
    desc: 'Japanese wabi-sabi meets Scandinavian hygge — calm perfection.',
  },
];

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

// ── Testimonials ──────────────────────────────────────────────────────────────
export const TESTIMONIALS = [
  {
    id: 't1',
    quote: 'I Square Spaces transformed our apartment into a home we are truly proud of. Every detail was considered and the execution was flawless.',
    author: 'Priya Nair',
    role: 'Homeowner · Residential Project',
    location: 'Bangalore',
  },
  {
    id: 't2',
    quote: 'Our new office reflects exactly who we are as a brand. The team listened, understood and delivered beyond expectations.',
    author: 'Rajan Mehta',
    role: 'Founder · Commercial Project',
    location: 'Chennai',
  },
  {
    id: 't3',
    quote: 'The modular kitchen they designed is both beautiful and incredibly practical. We use and love every inch of it.',
    author: 'Ananya Krishnan',
    role: 'Homeowner · Kitchen Project',
    location: 'Coimbatore',
  },
];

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
    answer: 'Timelines vary by scope. A single-room redesign may take 4–6 weeks, while a complete home project can span 3–5 months. During our initial consultation we provide a detailed project timeline specific to your space.',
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
