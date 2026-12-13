import { Link } from 'react-router-dom';
import { ArrowRight, Check, GraduationCap, Clock, Users, BookOpen, Star, Zap, Monitor } from 'lucide-react';
import { TRAINING_HIGHLIGHTS, getTrainingFormUrl } from '../data/config';
import { PAGE_IMAGES } from '../data/images';
import { useScrollReveal } from '../hooks/useScrollReveal';

const IMG = PAGE_IMAGES.training;

const MODULES = [
  { icon: BookOpen, title: 'Design Fundamentals', desc: 'Space planning, colour theory, materials science and architectural drawing from first principles.' },
  { icon: Monitor, title: 'Software Mastery', desc: 'Industry-standard tools: AutoCAD, SketchUp, 3ds Max and V-Ray photorealistic rendering.' },
  { icon: Users, title: 'Live Project Exposure', desc: 'Work on real ongoing projects under senior designer mentorship from day one.' },
  { icon: GraduationCap, title: 'Portfolio Development', desc: 'Build a professional portfolio and prepare for design industry interviews and placements.' },
];

const PROGRAM_STATS = [
  { value: '60', label: 'Days Training' },
  { value: '30+', label: 'Live Projects' },
  { value: '100%', label: 'Placements' },
  { value: '5+', label: 'Years Experience' },
];

const WHY_ITEMS = [
  { icon: Zap, title: 'Practice-first curriculum', desc: 'Built by practising designers, not academics. Every module maps to what studios actually hire for.' },
  { icon: Star, title: 'Real studio environment', desc: 'You train inside a working design studio — not a classroom. Real briefs, real deadlines, real feedback.' },
  { icon: Clock, title: 'Flexible batch timings', desc: 'Morning and evening batches available. Designed around working professionals and recent graduates alike.' },
];

export default function TrainingPage() {
  useScrollReveal();
  const trainingFormUrl = getTrainingFormUrl();

  return (
    <>
      {/* ═══════════════════════════════════════════════════════════════
          CAMPAIGN HERO — full-bleed, editorial, high-impact
      ═══════════════════════════════════════════════════════════════ */}
      <section
        className="relative min-h-screen flex items-end overflow-hidden"
        aria-label="Training Programme Hero"
      >
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src={IMG.hero}
            alt="Modern fluted interior work showcased by I Square Spaces design studio"
            className="w-full h-full object-cover"
            loading="eager"
          />
          {/* Layered scrims for maximum text contrast */}
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to top, rgba(18,18,18,0.96) 0%, rgba(18,18,18,0.65) 50%, rgba(18,18,18,0.25) 100%)' }}
          />
          <div className="absolute inset-0 bg-obsidian/20" />
        </div>

        {/* Amber left strip */}
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber z-20" />

        {/* Content — editorial layout */}
        <div className="container-site relative z-20 pb-20 md:pb-28 pt-36 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">

            {/* Left — campaign copy */}
            <div>
              <span className="micro-label text-amber block mb-5">
                • Interior Design Training Programme
              </span>
              <h1 className="font-display text-display-xl font-bold text-white leading-[1.02] tracking-tight mb-6">
                Turn Your Passion<br />Into a Career.
              </h1>
              <p className="text-white/80 text-base leading-relaxed mb-8 max-w-md">
                Industry-ready training by practising designers. Real projects. Real studio. Real career outcomes.
              </p>
              <div className="flex flex-wrap gap-3">
                {trainingFormUrl && (
                  <a
                    href={trainingFormUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-amber"
                  >
                    Apply Now <ArrowRight size={14} />
                  </a>
                )}
                <a href="#programme" className="btn-ghost-light">
                  Explore Programme
                </a>
              </div>
            </div>

            {/* Right — stat pills */}
            <div className="grid grid-cols-2 gap-3">
              {PROGRAM_STATS.map(({ value, label }) => (
                <div key={label} className="border border-white/15 bg-white/5 backdrop-blur-sm p-5">
                  <p className="font-display text-3xl font-bold text-amber mb-1">{value}</p>
                  <p className="micro-label text-white/70">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Scroll cue */}
          <div className="flex items-center gap-3 mt-14">
            <div className="w-px h-8 bg-white/20" />
            <span className="micro-label text-white/60">Scroll to explore</span>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          PROGRAMME OVERVIEW — alternating light section
      ═══════════════════════════════════════════════════════════════ */}
      <section id="programme" className="section-pad bg-alabaster">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="reveal">
              <span className="micro-label text-amber block mb-3">• Learn With Us</span>
              <h2 className="font-display text-display-md font-bold text-obsidian leading-tight tracking-tight mb-4">
                Training Built on Real-World Practice
              </h2>
              <div className="w-10 h-px bg-amber mb-6" />
              <p className="text-stone text-sm leading-relaxed mb-6">
                Our training is designed by working professionals to give students genuine industry exposure — not just theory. Every module is taught inside an active design studio, on real ongoing projects.
              </p>
              <ul className="space-y-3 mb-8">
                {TRAINING_HIGHLIGHTS.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-xs text-stone">
                    <Check size={13} className="mt-0.5 shrink-0 text-amber" />
                    {h}
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="btn-primary">
                Get Programme Details <ArrowRight size={14} />
              </Link>
            </div>

            <div className="reveal relative">
              <div className="relative overflow-hidden aspect-[4/3]">
                <img
                  src={IMG.studio}
                  alt="Completed two-tone modular kitchen built by I Square Spaces"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                {/* Gradient scrim */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: 'linear-gradient(to top, rgba(18,18,18,0.5) 0%, transparent 50%)' }}
                />
              </div>
              {/* Amber accent */}
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-amber -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          CURRICULUM MODULES — dark section
      ═══════════════════════════════════════════════════════════════ */}
      <section className="section-pad bg-obsidian">
        <div className="container-site">
          <div className="reveal text-center mb-14">
            <span className="micro-label text-amber block mb-3">• Curriculum</span>
            <h2 className="font-display text-display-md font-bold text-white leading-tight tracking-tight">
              What You Will Learn
            </h2>
            <div className="w-10 h-px bg-amber mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {MODULES.map(({ icon: Icon, title, desc }, i) => (
              <div
                key={title}
                className="reveal group border border-white/10 p-8 hover:border-amber transition-all duration-300"
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                <div className="w-11 h-11 border border-amber flex items-center justify-center mb-5 group-hover:bg-amber transition-colors duration-300">
                  <Icon size={18} className="text-amber group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-display font-bold text-sm text-white mb-2">{title}</h3>
                <p className="text-xs text-white/70 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          WHY I SQUARE — light editorial
      ═══════════════════════════════════════════════════════════════ */}
      <section className="section-pad bg-white">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="reveal relative overflow-hidden aspect-[4/3]">
              <img
                src={IMG.detail}
                alt="Custom lit bedroom wardrobe craftsmanship at I Square Spaces"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              {/* Scrim */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'linear-gradient(to right, rgba(18,18,18,0.4) 0%, transparent 55%)' }}
              />
            </div>
            <div className="reveal">
              <span className="micro-label text-amber block mb-3">• Why I Square Spaces</span>
              <h2 className="font-display text-display-md font-bold text-obsidian leading-tight tracking-tight mb-8">
                The Studio Difference
              </h2>
              <div className="space-y-6">
                {WHY_ITEMS.map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex gap-4">
                    <div className="w-10 h-10 border border-amber flex items-center justify-center shrink-0">
                      <Icon size={16} className="text-amber" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-sm text-obsidian mb-1">{title}</h3>
                      <p className="text-xs text-stone leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          APPLY NOW — Bold campaign CTA section
      ═══════════════════════════════════════════════════════════════ */}
      <section className="section-pad bg-amber relative overflow-hidden">
        {/* Repeating diagonal pattern overlay */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 1px, transparent 0, transparent 50%)',
            backgroundSize: '12px 12px',
          }}
          aria-hidden="true"
        />
        {/* Large ornamental text */}
        <div
          className="absolute right-0 top-1/2 -translate-y-1/2 font-display font-bold text-white/10 select-none pointer-events-none leading-none"
          style={{ fontSize: 'clamp(8rem, 20vw, 16rem)' }}
          aria-hidden="true"
        >
          APPLY
        </div>

        <div className="container-site relative z-10">
          <div className="max-w-2xl reveal">
            <span className="micro-label text-white/90 block mb-4">• Enrol Now · Batch Open</span>
            <h2 className="font-display text-display-lg font-bold text-white leading-tight tracking-tight mb-5">
              Begin Your Design Career Today.
            </h2>
            <p className="text-white/95 text-sm leading-relaxed mb-8 max-w-lg">
              {trainingFormUrl
                ? 'Applications for the upcoming batch are now open. Submit the official application form and our studio team will share upcoming batch dates, fees, and eligibility details within 24 hours.'
                : 'Enquiries for the upcoming batch are open. Reach out to our studio team directly and we will share upcoming batch dates, fees, and eligibility details within 24 hours.'}
            </p>
            <div className="flex flex-wrap gap-3">
              {trainingFormUrl && (
                <a
                  href={trainingFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-obsidian text-white px-7 py-3.5 text-xs font-semibold tracking-micro uppercase transition-all duration-300 hover:bg-white hover:text-obsidian focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Apply Now <ArrowRight size={14} />
                </a>
              )}
              <Link
                to="/contact"
                className={
                  trainingFormUrl
                    ? 'inline-flex items-center gap-2 border border-white/60 text-white px-7 py-3.5 text-xs font-semibold tracking-micro uppercase transition-all duration-300 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white'
                    : 'inline-flex items-center gap-2 bg-obsidian text-white px-7 py-3.5 text-xs font-semibold tracking-micro uppercase transition-all duration-300 hover:bg-white hover:text-obsidian focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white'
                }
              >
                {trainingFormUrl ? 'Ask a Question' : 'Contact Studio'}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
