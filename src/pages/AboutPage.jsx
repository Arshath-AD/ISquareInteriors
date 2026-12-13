import { Link } from 'react-router-dom';
import { ArrowRight, Eye, Lightbulb, Heart, Award } from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import { STATS } from '../data/config';
import { PAGE_IMAGES } from '../data/images';
import { useScrollReveal } from '../hooks/useScrollReveal';

const VALUES = [
  { icon: Eye,       title: 'Attention to Detail',  desc: 'We obsess over every detail — from the finish of a surface to the rhythm of a room — because excellence lives in the specifics.' },
  { icon: Lightbulb, title: 'Thoughtful Creativity', desc: 'Creativity guided by purpose. We design spaces that work beautifully in real life, not just in photographs.' },
  { icon: Heart,     title: 'Client Partnership',   desc: 'We listen deeply, collaborate openly and treat every brief as a privilege, not a transaction.' },
  { icon: Award,     title: 'Craft & Quality',      desc: 'We hold our work to an uncompromising standard — selecting materials, suppliers and craftspeople with care.' },
];

export default function AboutPage() {
  useScrollReveal();

  return (
    <>
      <PageHero
        title="About I Square Spaces"
        subtitle="A design studio driven by craft, curiosity and a belief that great interiors change how people live."
        breadcrumb={[{ label: 'Home', path: '/' }, { label: 'About Us' }]}
        image={PAGE_IMAGES.about.hero}
        bottomFade="alabaster"
      />

      {/* ── Our Story ─────────────────────────────────────────────── */}
      <section className="section-pad bg-alabaster">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="reveal">
              <SectionHeading label="Our Story" title="Spaces That Feel Like You" />
              <div className="mt-6 space-y-4 text-stone text-sm leading-relaxed">
                <p>
                  I Square Spaces was founded on a simple but powerful conviction: every person deserves a space that reflects their identity, supports their daily life and brings them genuine joy.
                </p>
                <p>
                  What started as a passion project has grown into a full-service design studio working across residential homes, commercial offices and retail environments — always with the same commitment to design integrity and client satisfaction.
                </p>
                <p>
                  We bring together architecture, interior design and project management under one roof, ensuring that the vision we develop together is the vision that is delivered.
                </p>
              </div>
              <Link to="/contact" className="btn-primary mt-8">
                Work With Us <ArrowRight size={14} />
              </Link>
            </div>

            {/* Image with amber accent block */}
            <div className="reveal">
              <div className="relative">
                <img
                  src={PAGE_IMAGES.about.story}
                  alt="Bespoke fluted timber living room media unit by I Square Spaces"
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover"
                />
                {/* Gradient scrim for depth */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: 'linear-gradient(135deg, rgba(18,18,18,0.12) 0%, transparent 60%)' }}
                />
                {/* Amber accent corner */}
                <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-amber -z-10" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats bar ─────────────────────────────────────────────── */}
      <section className="bg-obsidian py-14">
        <div className="container-site">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 md:divide-x md:divide-white/[0.08]">
            {STATS.map(({ value, label }) => (
              <div key={label} className="text-center px-6 reveal">
                <p className="font-display text-4xl font-bold text-amber mb-1">{value}</p>
                <p className="micro-label text-white/65">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mission & Vision ──────────────────────────────────────── */}
      <section className="section-pad bg-white">
        <div className="container-site">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="reveal border-l-2 border-amber pl-8 py-2">
              <span className="micro-label text-amber block mb-3">Mission</span>
              <h2 className="font-display text-display-sm font-bold text-obsidian mb-3">Our Mission</h2>
              <p className="text-stone text-sm leading-relaxed">
                To create interior spaces of lasting quality and beauty — spaces that enhance the lives of the people who inhabit them and reflect the unique character of each client.
              </p>
            </div>
            <div className="reveal border-l-2 border-amber pl-8 py-2" style={{ transitionDelay: '120ms' }}>
              <span className="micro-label text-amber block mb-3">Vision</span>
              <h2 className="font-display text-display-sm font-bold text-obsidian mb-3">Our Vision</h2>
              <p className="text-stone text-sm leading-relaxed">
                To be recognised as the design partner of choice for discerning clients who value craftsmanship, creativity and a genuine commitment to their satisfaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ────────────────────────────────────────────────── */}
      <section className="section-pad bg-alabaster">
        <div className="container-site">
          <div className="reveal">
            <SectionHeading label="Our Values" title="What We Stand For" align="center" />
          </div>
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map(({ icon: Icon, title, desc }, i) => (
              <div
                key={title}
                className="reveal group text-center p-8 hover:bg-white transition-colors duration-300"
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                <div className="w-14 h-14 mx-auto border border-amber flex items-center justify-center mb-5 group-hover:bg-amber transition-colors duration-300">
                  <Icon size={22} className="text-amber group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-display font-bold text-base text-obsidian mb-3">{title}</h3>
                <p className="text-xs text-stone leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Design Philosophy ─────────────────────────────────────── */}
      <section className="section-pad bg-obsidian relative overflow-hidden">
        {/* Subtle ornament */}
        <svg className="ornament-bg absolute right-0 top-0 opacity-[0.04]" width="400" height="400" viewBox="0 0 400 400" fill="none" aria-hidden="true">
          <circle cx="400" cy="0" r="300" stroke="white" strokeWidth="1" />
          <circle cx="400" cy="0" r="200" stroke="white" strokeWidth="0.5" />
        </svg>
        <div className="container-site relative z-10">
          <div className="max-w-3xl mx-auto text-center reveal">
            <SectionHeading label="Design Philosophy" title="How We Approach Design" align="center" light />
            <div className="mt-8 space-y-4 text-white/75 text-sm leading-relaxed">
              <p>We begin every project by listening — not just to what you want your space to look like, but how you want it to feel, how you want to live in it and what it means to you.</p>
              <p>From that foundation, we build a design concept rooted in your life, not in trends. We select materials, proportions and palettes that will age gracefully and never feel outdated.</p>
              <p>Throughout execution, we maintain rigorous standards — managing every contractor, supplier and craftsperson to ensure the final space matches the vision we developed together.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Conversion CTA ────────────────────────────────────────── */}
      <section className="section-pad bg-alabaster">
        <div className="container-site text-center reveal">
          <span className="micro-label text-amber block mb-3">Start Here</span>
          <h2 className="font-display text-display-md font-bold text-obsidian mb-4">Begin Your Design Journey</h2>
          <p className="text-stone text-sm max-w-md mx-auto mb-8 leading-relaxed">
            Every great interior begins with a conversation. We'd love to hear about your space.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/site-visit" className="btn-primary">
              Book a Free Site Visit <ArrowRight size={14} />
            </Link>
            <Link to="/contact" className="btn-ghost-dark">Get In Touch</Link>
          </div>
        </div>
      </section>
    </>
  );
}
