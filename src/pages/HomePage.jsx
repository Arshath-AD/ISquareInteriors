import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, ArrowLeft, ChevronDown,
  Plus, Minus
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import {
  HERO_IMAGES, MISSION_IMAGES, HOME_PROJECTS,
  STYLE_FILTERS, PROCESS_STEPS, TESTIMONIALS,
  PARTNERS, FAQ_ITEMS, PAGE_IMAGES,
} from '../data/images';
import { STATS, getBusinessEmail, getBusinessPhones } from '../data/config';

// ─────────────────────────────────────────────────────────────────────────────
// 1. HERO — Full-bleed with crossfade slides
// ─────────────────────────────────────────────────────────────────────────────
function HeroSection() {
  const [current, setCurrent] = useState(0);
  const timer = useRef(null);

  const next = () => setCurrent((c) => (c + 1) % HERO_IMAGES.length);
  const prev = () => setCurrent((c) => (c - 1 + HERO_IMAGES.length) % HERO_IMAGES.length);
  const goto = (i) => { setCurrent(i); clearInterval(timer.current); };

  useEffect(() => {
    timer.current = setInterval(next, 6500);
    return () => clearInterval(timer.current);
  }, []);

  const slide = HERO_IMAGES[current];

  return (
    <section
      className="relative min-h-screen min-h-[100svh] flex items-end overflow-hidden"
      aria-label="Hero — I Square Spaces"
    >
      {/* Slides */}
      {HERO_IMAGES.map((s, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-[1200ms] ${i === current ? 'opacity-100' : 'opacity-0'}`}
          aria-hidden={i !== current}
        >
          <img
            src={s.src}
            alt={s.alt}
            className="w-full h-full object-cover object-center"
            loading={i === 0 ? 'eager' : 'lazy'}
          />
          {/* Gradient overlay — stronger contrast over textured interiors on mobile & desktop */}
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to top, rgba(18,18,18,0.94) 0%, rgba(18,18,18,0.68) 52%, rgba(18,18,18,0.34) 100%)' }}
          />
        </div>
      ))}

      {/* Amber left accent strip */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber z-20" />

      {/* Content — anchored bottom-left with safe top clearance below overhanging mobile logo */}
      <div className="container-site relative z-20 pb-12 sm:pb-24 md:pb-28 pt-32 sm:pt-36 w-full">
        <div className="max-w-3xl">
          {/* Micro-label */}
          <p className="micro-label text-amber mb-4 sm:mb-5 tracking-micro">
            Interior Design & Training Studio
          </p>

          {/* Headline — animates on slide change */}
          <h1 key={current} className="font-display text-display-xl text-white leading-[1.08] sm:leading-[1.05] animate-fade-up mb-4 sm:mb-5 break-words">
            {slide.headline.map((line, li) => (
              <span key={li} className="block">{line}</span>
            ))}
          </h1>

          {/* Subline */}
          <p
            key={`sub-${current}`}
            className="text-white/80 text-sm sm:text-base md:text-lg leading-relaxed mb-7 sm:mb-9 max-w-lg animate-fade-in"
          >
            {slide.sub}
          </p>

          {/* CTAs — stacked vertically on mobile, inline on sm+ */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
            <Link to="/projects" className="btn-amber w-full sm:w-auto justify-center min-h-[48px]">
              View Our Work <ArrowRight size={14} />
            </Link>
            <Link to="/site-visit" className="btn-ghost-light w-full sm:w-auto justify-center min-h-[48px]">
              Book a Site Visit
            </Link>
          </div>
        </div>

        {/* Bottom row — indicators + prev/next */}
        <div className="flex items-center justify-between gap-4 mt-8 sm:mt-14">
          {/* Dot-line indicators (padded vertically for comfortable touch tap target) */}
          <div className="flex items-center gap-2">
            {HERO_IMAGES.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goto(i)}
                aria-label={`Go to slide ${i + 1}`}
                className="py-3 flex items-center"
              >
                <span
                  className={`block transition-all duration-500 rounded-none ${i === current
                      ? 'w-10 h-0.5 bg-amber'
                      : 'w-4 h-0.5 bg-white/35 hover:bg-white/65'
                    }`}
                />
              </button>
            ))}
          </div>

          {/* Prev / Next */}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="w-11 h-11 sm:w-9 sm:h-9 border border-white/25 flex items-center justify-center text-white hover:bg-amber hover:border-amber transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber"
            >
              <ArrowLeft size={15} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="w-11 h-11 sm:w-9 sm:h-9 border border-white/25 flex items-center justify-center text-white hover:bg-amber hover:border-amber transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber"
            >
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* Scroll cue — desktop/tablet only so it never crowds mobile carousel controls */}
      <div className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex-col items-center gap-1 text-white/40">
        <div className="w-px h-10 bg-gradient-to-b from-transparent to-white/40" />
        <ChevronDown size={14} className="animate-bounce" />
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. STATS BAR — Dark obsidian band
// ─────────────────────────────────────────────────────────────────────────────
function StatsBar() {
  return (
    <section className="bg-obsidian py-10 md:py-12" aria-label="Key statistics">
      <div className="container-site">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 md:divide-x md:divide-white/[0.08]">
          {STATS.map(({ value, label }) => (
            <div key={label} className="text-center px-6">
              <p className="font-display text-3xl md:text-4xl font-bold text-amber mb-1 tracking-tight">
                {value}
              </p>
              <p className="micro-label text-white/65">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. MISSION — Light editorial section
// ─────────────────────────────────────────────────────────────────────────────
function MissionSection() {
  return (
    <section className="section-pad bg-alabaster relative overflow-hidden" aria-label="Mission">
      {/* Subtle ornament */}
      <svg
        className="ornament-bg absolute left-0 top-0 opacity-[0.03] pointer-events-none"
        width="500" height="500" viewBox="0 0 500 500" fill="none"
        aria-hidden="true"
      >
        <circle cx="0" cy="500" r="400" stroke="#121212" strokeWidth="1" />
        <circle cx="0" cy="500" r="300" stroke="#121212" strokeWidth="0.5" />
        <circle cx="0" cy="500" r="200" stroke="#121212" strokeWidth="0.5" />
      </svg>

      <div className="container-site relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">

          {/* Left — label col */}
          <div className="lg:col-span-3 reveal">
            <div className="lg:sticky lg:top-28">
              <span className="micro-label text-amber block mb-3">Mission</span>
              <div className="w-8 h-px bg-amber mb-6" />
              <p className="text-xs text-stone leading-relaxed">
                Interior Design &amp; Training Studio
              </p>
            </div>
          </div>

          {/* Right — editorial statement */}
          <div className="lg:col-span-9">
            <h2 className="reveal font-display text-display-lg font-bold text-obsidian leading-[1.05] tracking-tight mb-8">
              A design studio built on the belief that every space has the power to transform the people who inhabit it.
            </h2>

            <div className="reveal grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <p className="text-sm text-stone leading-relaxed">
                At I Square Spaces, we approach every project as a unique narrative. We listen deeply, design thoughtfully, and deliver spaces that endure — both in quality and in feeling.
              </p>
              <p className="text-sm text-stone leading-relaxed">
                Our studio blends rigorous spatial thinking with an intuitive eye for material, light and human experience — producing interiors that are as functional as they are beautiful.
              </p>
            </div>

            {/* Preview thumbnails */}
            <div className="reveal grid grid-cols-2 gap-4">
              {MISSION_IMAGES.map((img, i) => (
                <div
                  key={i}
                  className={`overflow-hidden ${i === 1 ? 'mt-8' : ''}`}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="w-full aspect-[4/3] object-cover transition-transform duration-700 ease-elegant hover:scale-[1.03]"
                  />
                </div>
              ))}
            </div>

            <div className="reveal mt-8 flex flex-wrap gap-3">
              <Link to="/about" className="btn-primary">
                Our Story <ArrowRight size={14} />
              </Link>
              <Link to="/services" className="btn-ghost-dark">
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. FEATURED PROJECTS — Dark asymmetric showcase
// ─────────────────────────────────────────────────────────────────────────────
function FeaturedProjectsSection() {
  return (
    <section className="section-pad bg-obsidian relative overflow-hidden" aria-labelledby="projects-heading">
      <div className="container-site">
        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div className="reveal">
            <span className="micro-label text-amber block mb-3">• Our Work</span>
            <h2
              id="projects-heading"
              className="font-display text-display-lg font-bold text-white leading-tight tracking-tight"
            >
              The Form of<br />Interior Design
            </h2>
          </div>
          <div className="reveal">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-micro uppercase text-white/70 hover:text-amber transition-colors group"
            >
              View all projects
              <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Staggered grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {HOME_PROJECTS.map((project, i) => {
            // Asymmetric: first card spans full on mobile, alternating offsets on desktop
            const isWide = i === 0;
            return (
              <article
                key={project.id}
                className={`reveal group relative overflow-hidden cursor-pointer
                  ${isWide ? 'md:col-span-2' : ''}
                  ${i === 2 ? 'md:mt-[-3rem]' : ''}
                `}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <Link to={`/projects/${project.id}`} className="block">
                  <div className={`relative overflow-hidden ${isWide ? 'aspect-[4/3] sm:aspect-[16/8] md:aspect-[16/7]' : 'aspect-[4/3]'}`}>
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-elegant group-hover:scale-105"
                    />
                    {/* Overlay */}
                    <div
                      className="absolute inset-0 transition-opacity duration-500"
                      style={{ background: 'linear-gradient(to top, rgba(18,18,18,0.85) 0%, rgba(18,18,18,0.1) 60%)' }}
                    />

                    {/* Hover amber line */}
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                    {/* Meta — always visible at bottom */}
                    <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 md:p-8">
                      <div className="flex items-end justify-between gap-4">
                        <div>
                          <p className="micro-label text-amber mb-2">{project.style} · {project.category}</p>
                          <h3 className="font-display text-display-sm font-bold text-white leading-tight">
                            {project.title}
                          </h3>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <p className="text-white/65 text-xs">{project.area}</p>
                          <p className="text-white/65 text-xs">{project.year}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 5. STYLE SELECTOR — Light section with interactive filter
// ─────────────────────────────────────────────────────────────────────────────
function StyleSelectorSection() {
  const [active, setActive] = useState('all');
  const current = STYLE_FILTERS.find((s) => s.id === active) || STYLE_FILTERS[0];

  return (
    <section className="section-pad bg-white relative" aria-label="Style selector">
      <div className="container-site">
        {/* Label */}
        <div className="reveal mb-12">
          <span className="micro-label text-amber block mb-3">• Style Library</span>
          <h2 className="font-display text-display-lg font-bold text-obsidian leading-tight tracking-tight">
            Find Your <em className="not-italic text-amber">Aesthetic</em>
          </h2>
        </div>

        <div className="reveal grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Filter pills */}
          <div>
            <div className="flex flex-col gap-1">
              {STYLE_FILTERS.map((style) => (
                <button
                  key={style.id}
                  onClick={() => setActive(style.id)}
                  className={`group flex items-center justify-between w-full px-5 py-4 text-left transition-all duration-300
                    ${active === style.id
                      ? 'bg-obsidian text-white'
                      : 'bg-transparent text-obsidian hover:bg-alabaster'
                    }`}
                >
                  <span className="flex items-baseline gap-3">
                    <span className={`font-display font-bold text-lg md:text-xl transition-colors
                      ${active === style.id ? 'text-white' : 'text-obsidian'}`}>
                      {style.label}
                    </span>
                    <span className={`micro-label transition-colors
                      ${active === style.id ? 'text-amber' : 'text-stone'}`}>
                      {style.tag}
                    </span>
                  </span>
                  <ArrowRight
                    size={15}
                    className={`transition-all duration-300
                      ${active === style.id
                        ? 'text-amber translate-x-0 opacity-100'
                        : 'text-stone/30 -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                      }`}
                  />
                </button>
              ))}
            </div>
            <div className="mt-8">
              <Link
                to={
                  current.category === 'All'
                    ? '/projects'
                    : `/projects?category=${encodeURIComponent(current.category)}`
                }
                className="btn-primary"
              >
                {current.category === 'All'
                  ? 'View All Projects'
                  : `View ${current.category} Projects`} <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* Preview image + desc */}
          <div className="relative">
            <div className="relative overflow-hidden aspect-[4/3]">
              {STYLE_FILTERS.map((style) => (
                <img
                  key={style.id}
                  src={style.image}
                  alt={style.label}
                  loading="lazy"
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-elegant
                    ${active === style.id ? 'opacity-100' : 'opacity-0'}`}
                />
              ))}
              {/* Amber corner accent */}
              <div className="absolute top-0 right-0 w-16 h-1 bg-amber" />
              <div className="absolute top-0 right-0 w-1 h-16 bg-amber" />
            </div>
            <div className="mt-5">
              <p
                key={active}
                className="text-sm text-stone leading-relaxed animate-fade-in"
              >
                {current.desc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 6. WORKFLOW / DESIGN PROCESS — Light section with stepped showcase
// ─────────────────────────────────────────────────────────────────────────────
function WorkflowSection() {
  const [activeStep, setActiveStep] = useState(0);

  const prev = () => setActiveStep((s) => (s - 1 + PROCESS_STEPS.length) % PROCESS_STEPS.length);
  const next = () => setActiveStep((s) => (s + 1) % PROCESS_STEPS.length);

  const step = PROCESS_STEPS[activeStep];

  return (
    <section className="section-pad bg-alabaster relative overflow-hidden" aria-label="Design process workflow">
      {/* BG grid ornament */}
      <svg
        className="ornament-bg absolute inset-0 w-full h-full opacity-[0.025]"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#121212" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      <div className="container-site relative z-10 text-center">
        {/* Header */}
        <div className="reveal mb-14">
          <span className="micro-label text-amber block mb-3">• Workflow</span>
          <h2 className="font-display text-display-lg font-bold text-obsidian leading-tight tracking-tight">
            Design Process
          </h2>
          <div className="w-10 h-px bg-amber mx-auto mt-4" />
          <p className="mt-5 text-sm text-stone leading-relaxed max-w-lg mx-auto">
            A structured, transparent journey from first conversation to final handover — always keeping you informed and in control.
          </p>
        </div>

        {/* Stepped showcase — card */}
        <div className="reveal max-w-2xl mx-auto">
          {/* Visual step display */}
          <div
            className="relative bg-obsidian p-6 sm:p-10 md:p-14 mb-8 overflow-hidden"
            style={{ minHeight: '220px' }}
          >
            {/* Step number ornament */}
            <span
              className="absolute right-6 top-4 font-display font-bold text-white/5 select-none pointer-events-none"
              style={{ fontSize: 'clamp(5rem, 12vw, 9rem)', lineHeight: 1 }}
              aria-hidden="true"
            >
              {step.step}
            </span>

            <div className="relative z-10 text-left">
              <span className="micro-label text-amber block mb-3">Step {step.step} of 05</span>
              <h3 className="font-display text-display-sm font-bold text-white mb-4">
                {step.title}
              </h3>
              <p className="text-white/75 text-sm leading-relaxed max-w-sm">{step.desc}</p>
            </div>

            {/* Bottom amber line */}
            <div
              className="absolute bottom-0 left-0 h-0.5 bg-amber transition-all duration-500"
              style={{ width: `${((activeStep + 1) / PROCESS_STEPS.length) * 100}%` }}
            />
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous step"
              className="w-11 h-11 sm:w-10 sm:h-10 border border-obsidian/20 flex items-center justify-center hover:bg-obsidian hover:text-white hover:border-obsidian transition-all duration-300"
            >
              <ArrowLeft size={16} />
            </button>

            {/* Dot pagination */}
            <div className="flex gap-1.5">
              {PROCESS_STEPS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveStep(i)}
                  aria-label={`Go to step ${i + 1}`}
                  className="p-1.5 flex items-center justify-center"
                >
                  <span
                    className={`block rounded-full transition-all duration-300 ${i === activeStep
                        ? 'w-6 h-2 bg-amber'
                        : 'w-2 h-2 bg-obsidian/15 hover:bg-obsidian/30'
                      }`}
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next step"
              className="w-11 h-11 sm:w-10 sm:h-10 border border-obsidian/20 flex items-center justify-center hover:bg-obsidian hover:text-white hover:border-obsidian transition-all duration-300"
            >
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Step overview strip */}
          <div className="hidden md:grid grid-cols-5 gap-1 mt-10">
            {PROCESS_STEPS.map((s, i) => (
              <button
                key={s.step}
                onClick={() => setActiveStep(i)}
                className={`group px-3 py-2 text-center transition-all duration-200
                  ${i === activeStep ? 'bg-obsidian' : 'hover:bg-obsidian/5'}`}
              >
                <span className={`micro-label block mb-1 ${i === activeStep ? 'text-amber' : 'text-stone'}`}>
                  {s.step}
                </span>
                <span className={`text-[10px] font-medium leading-tight ${i === activeStep ? 'text-white' : 'text-stone'}`}>
                  {s.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 7. TESTIMONIALS — Dark atmospheric section
// ─────────────────────────────────────────────────────────────────────────────
function TestimonialsSection() {
  const [active, setActive] = useState(0);
  if (!TESTIMONIALS.length) return null;

  return (
    <section
      className="section-pad relative overflow-hidden"
      style={{ background: '#0E0E0E' }}
      aria-labelledby="testimonials-heading"
    >
      {/* Subtle textured overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'4\' height=\'4\' viewBox=\'0 0 4 4\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Crect x=\'0\' y=\'0\' width=\'2\' height=\'2\' fill=\'%23ffffff\'/%3E%3C/svg%3E")',
          backgroundSize: '4px 4px',
        }}
        aria-hidden="true"
      />

      {/* Large decorative quote mark */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-white/[0.03] select-none pointer-events-none"
        style={{ fontSize: 'clamp(14rem, 30vw, 24rem)', lineHeight: 1 }}
        aria-hidden="true"
      >
        "
      </div>

      <div className="container-site relative z-10">
        {/* Header */}
        <div className="reveal text-center mb-14">
          <span className="micro-label text-amber block mb-3">• Client Stories</span>
          <h2
            id="testimonials-heading"
            className="font-display text-display-md font-bold text-white leading-tight tracking-tight"
          >
            Real Stories From<br />Our Clients
          </h2>
        </div>

        {/* Testimonial */}
        <div className="reveal max-w-3xl mx-auto text-center">
          <blockquote key={active} className="animate-fade-in">
            <p className="font-display text-xl md:text-2xl text-white/80 leading-relaxed italic mb-8 font-light">
              "{TESTIMONIALS[active].quote}"
            </p>
            <footer className="mt-2">
              <div className="w-8 h-px bg-amber mx-auto mb-5" />
              <p className="font-semibold text-white text-sm">{TESTIMONIALS[active].author}</p>
              <p className="micro-label text-white/40 mt-1">{TESTIMONIALS[active].role}</p>
            </footer>
          </blockquote>

          {/* Indicators + arrows */}
          <div className="flex items-center justify-center gap-5 mt-10">
            <button
              onClick={() => setActive((a) => (a - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
              aria-label="Previous testimonial"
              className="w-9 h-9 border border-white/15 flex items-center justify-center text-white hover:bg-amber hover:border-amber transition-all duration-300"
            >
              <ArrowLeft size={14} />
            </button>

            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  aria-label={`Testimonial ${i + 1}`}
                  className={`rounded-full transition-all duration-300 ${i === active ? 'w-6 h-2 bg-amber' : 'w-2 h-2 bg-white/20 hover:bg-white/40'
                    }`}
                />
              ))}
            </div>

            <button
              onClick={() => setActive((a) => (a + 1) % TESTIMONIALS.length)}
              aria-label="Next testimonial"
              className="w-9 h-9 border border-white/15 flex items-center justify-center text-white hover:bg-amber hover:border-amber transition-all duration-300"
            >
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 8. PARTNERS & FAQ — Dark section
// ─────────────────────────────────────────────────────────────────────────────
function AccordionItem({ item, isOpen, onToggle }) {
  return (
    <div className="border-b border-white/10">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-4 py-5 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber"
      >
        <div className="flex items-baseline gap-5">
          <span className="micro-label text-amber flex-shrink-0">{item.id}</span>
          <span className={`font-display text-sm md:text-base font-semibold transition-colors duration-200
            ${isOpen ? 'text-amber' : 'text-white group-hover:text-amber'}`}>
            {item.question}
          </span>
        </div>
        <div className={`flex-shrink-0 w-7 h-7 border flex items-center justify-center transition-all duration-300
          ${isOpen ? 'border-amber bg-amber text-white' : 'border-white/25 text-white/70'}`}>
          {isOpen ? <Minus size={13} /> : <Plus size={13} />}
        </div>
      </button>
      <div
        className={`overflow-hidden transition-all duration-[400ms] ease-elegant ${isOpen ? 'max-h-96 pb-5' : 'max-h-0'}`}
      >
        <p className="text-sm text-white/70 leading-relaxed pl-0 sm:pl-10">
          {item.answer}
        </p>
      </div>
    </div>
  );
}

function PartnersFaqSection() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <section className="section-pad bg-obsidian" aria-label="Partners and FAQ">
      <div className="container-site">
        {/* Partners strip */}
        <div className="reveal mb-16 md:mb-20">
          <span className="micro-label text-amber block mb-8 text-center">• Featured Partners</span>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-0 border-t border-l border-white/[0.08]">
            {PARTNERS.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-center py-5 px-4 border-r border-b border-white/[0.08] hover:bg-white/5 transition-colors duration-300"
              >
                <span className="font-display font-bold text-white/55 text-xs md:text-sm tracking-wide hover:text-white/85 transition-colors duration-300 text-center">
                  {p.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="reveal grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20">
          {/* Left label */}
          <div className="lg:col-span-4">
            <span className="micro-label text-amber block mb-3">• FAQ</span>
            <h2 className="font-display text-display-md font-bold text-white leading-tight tracking-tight mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-white/65 leading-relaxed mb-6">
              Everything you need to know before starting your project with I Square Spaces.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-micro uppercase text-amber hover:text-white transition-colors group"
            >
              Ask a question
              <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Right accordion */}
          <div className="lg:col-span-8">
            {FAQ_ITEMS.map((item) => (
              <AccordionItem
                key={item.id}
                item={item}
                isOpen={openFaq === item.id}
                onToggle={() => setOpenFaq(openFaq === item.id ? null : item.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CTA Banner — before footer
// ─────────────────────────────────────────────────────────────────────────────
function CtaBanner() {
  const businessEmail = getBusinessEmail();
  const businessPhones = getBusinessPhones();

  return (
    <section className="relative py-24 overflow-hidden bg-alabaster">
      {/* Subtle image bg */}
      <div className="absolute inset-0">
        <img
          src={PAGE_IMAGES.homeCtaBg}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="w-full h-full object-cover opacity-[0.08]"
        />
      </div>
      {/* Amber left strip */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber" />

      <div className="container-site relative z-10 text-center reveal">
        <span className="micro-label text-amber block mb-5">Start Your Project</span>
        <h2 className="font-display text-display-lg font-bold text-obsidian leading-tight tracking-tight mb-5">
          Ready to Transform<br />Your Space?
        </h2>
        <p className="text-stone text-sm leading-relaxed max-w-md mx-auto mb-9">
          Let's begin with a conversation. Book a free site visit and receive a detailed quotation within 48 hours — no obligation.
        </p>
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 justify-center">
          <Link to="/site-visit" className="btn-primary w-full sm:w-auto justify-center min-h-[48px]">
            Book a Site Visit <ArrowRight size={14} />
          </Link>
          <Link to="/contact" className="btn-ghost-dark w-full sm:w-auto justify-center min-h-[48px]">
            Contact Us
          </Link>
        </div>
        {(businessEmail || businessPhones.length > 0) && (
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-stone">
            {businessEmail && (
              <a
                href={`mailto:${businessEmail}`}
                className="font-semibold text-obsidian hover:text-amber transition-colors py-1 break-all"
              >
                {businessEmail}
              </a>
            )}
            {businessPhones.map((phoneItem) => (
              <a
                key={phoneItem.key}
                href={phoneItem.href}
                className="font-semibold text-obsidian hover:text-amber transition-colors py-1"
              >
                {phoneItem.value}
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PAGE EXPORT
// ─────────────────────────────────────────────────────────────────────────────
export default function HomePage() {
  useScrollReveal();

  return (
    <>
      <HeroSection />
      <StatsBar />
      <MissionSection />
      <FeaturedProjectsSection />
      <StyleSelectorSection />
      <WorkflowSection />
      <TestimonialsSection />
      <PartnersFaqSection />
      <CtaBanner />
    </>
  );
}
