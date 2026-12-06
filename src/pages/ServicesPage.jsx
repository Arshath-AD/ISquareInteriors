import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import { SERVICES } from '../data/config';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Home as HomeIcon, Building2, ChefHat, Sofa, KeyRound } from 'lucide-react';

const SERVICE_ICON_MAP = { Home: HomeIcon, Building2, ChefHat, Sofa, KeyRound };

// Centralized service images (ready for ImageKit swap)
const SERVICE_IMAGES = [
  'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&q=75&auto=format',
  'https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&q=75&auto=format',
  'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=900&q=75&auto=format',
  'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=900&q=75&auto=format',
  'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&q=75&auto=format',
];

export default function ServicesPage() {
  useScrollReveal();

  return (
    <>
      <PageHero
        title="Our Services"
        subtitle="Comprehensive interior design solutions for homes, offices and commercial spaces — delivered with care and expertise."
        breadcrumb={[{ label: 'Home', path: '/' }, { label: 'Services' }]}
        image="/Landscape/lans2.jpeg"
        bottomFade="alabaster"
      />

      {/* ── Services list ─────────────────────────────────────────── */}
      <section className="section-pad bg-alabaster">
        <div className="container-site space-y-24 md:space-y-32">
          {SERVICES.map((svc, i) => {
            const Icon   = SERVICE_ICON_MAP[svc.icon] || HomeIcon;
            const isEven = i % 2 === 1;

            return (
              <div
                key={svc.id}
                id={svc.id}
                className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center reveal"
              >
                {/* Image with gradient scrim */}
                <div className={`relative group overflow-hidden ${isEven ? 'lg:order-2' : ''}`}>
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <img
                      src={SERVICE_IMAGES[i]}
                      alt={svc.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-elegant group-hover:scale-105"
                    />
                    {/* Purposeful gradient scrim — edge tint */}
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: isEven
                          ? 'linear-gradient(to right, rgba(18,18,18,0.35) 0%, transparent 55%)'
                          : 'linear-gradient(to left,  rgba(18,18,18,0.35) 0%, transparent 55%)',
                      }}
                    />
                    {/* Service number badge */}
                    <span className="absolute top-4 left-4 micro-label bg-obsidian text-white px-3 py-1">
                      {`0${i + 1}`}
                    </span>
                  </div>
                  {/* Amber accent corner */}
                  <div className={`absolute -bottom-4 w-20 h-20 bg-amber -z-10 ${isEven ? '-left-4' : '-right-4'}`} />
                </div>

                {/* Content */}
                <div className={isEven ? 'lg:order-1' : ''}>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 border border-amber flex items-center justify-center">
                      <Icon size={18} className="text-amber" />
                    </div>
                    <span className="micro-label text-amber">{svc.id.replace('-', ' ')}</span>
                  </div>
                  <h2 className="font-display text-display-sm font-bold text-obsidian mb-4">{svc.title}</h2>
                  <p className="text-stone text-sm leading-relaxed mb-6">{svc.shortDesc}</p>
                  <ul className="space-y-2.5 mb-8">
                    {svc.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-xs text-stone">
                        <Check size={13} className="mt-0.5 shrink-0 text-amber" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link to="/site-visit" className="btn-primary">
                    Book a Site Visit <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Dark CTA ──────────────────────────────────────────────── */}
      <section className="bg-obsidian py-24 relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber" />
        <div className="container-site text-center reveal">
          <SectionHeading label="Get Started" title="Ready to Begin?" align="center" light />
          <p className="text-white/50 max-w-md mx-auto mt-4 mb-8 text-sm leading-relaxed">
            Book a free site visit and let our team understand your space and requirements before we provide a detailed, transparent quotation.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/site-visit" className="btn-amber">
              Book a Site Visit <ArrowRight size={14} />
            </Link>
            <Link to="/contact" className="btn-ghost-light">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
