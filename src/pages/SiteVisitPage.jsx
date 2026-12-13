import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Ruler, FileText, CheckCircle, Clock, Shield, Phone } from 'lucide-react';
import SiteVisitForm from '../components/SiteVisitForm';
import { SITE_VISIT_STEPS, getBusinessEmail, getBusinessPhones } from '../data/config';
import { PAGE_IMAGES } from '../data/images';
import { useScrollReveal } from '../hooks/useScrollReveal';

const IMG = PAGE_IMAGES.siteVisit;

const STEP_ICONS = [MapPin, Ruler, FileText, CheckCircle];

const VALUE_PROPS = [
  { icon: Clock,  title: '48-Hour Quotation',     desc: 'Receive a detailed, itemised quotation within 48 hours of the site visit — always transparent, no hidden costs.' },
  { icon: Shield, title: 'Zero Obligation',       desc: 'Our site visit and quotation are completely free. You\'re under no obligation to proceed — but most clients do.' },
  { icon: Phone,  title: 'Direct Designer Access', desc: 'You\'ll meet an experienced I Square Spaces designer — not a sales rep. Real expertise from the first conversation.' },
];

const phones = getBusinessPhones();
const primaryPhone = phones[0] || null;
const businessEmail = getBusinessEmail();

function scrollToBookingForm(e) {
  e.preventDefault();
  const el = document.getElementById('booking-form');
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function SiteVisitPage() {
  useScrollReveal();

  return (
    <>
      {/* ═══════════════════════════════════════════════════════════════
          CONVERSION HERO — value-proposition-first
      ═══════════════════════════════════════════════════════════════ */}
      <section className="relative min-h-[72vh] flex items-end overflow-hidden" aria-label="Site Visit Hero">
        <div className="absolute inset-0">
          <img
            src={IMG.hero}
            alt="Custom marble and wooden louver kitchen designed by I Square Spaces"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to top, rgba(18,18,18,0.92) 0%, rgba(18,18,18,0.55) 50%, rgba(18,18,18,0.20) 100%)' }}
          />
          <div className="absolute inset-0 bg-obsidian/15" />
        </div>
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber z-20" />

        <div className="container-site relative z-20 pb-16 md:pb-24 pt-36 w-full">
          <div className="max-w-2xl">
            <span className="micro-label text-amber block mb-5">• Free · No Obligation · 48-Hour Quote</span>
            <h1 className="font-display text-display-xl font-bold text-white leading-[1.02] tracking-tight mb-5">
              We Come to You.<br />You Get a Quote.<br />
              <em className="not-italic text-amber">Completely Free.</em>
            </h1>
            <p className="text-white/75 text-base leading-relaxed mb-8 max-w-md">
              Our designer visits your space, understands your vision and delivers a detailed, transparent quotation within 48 hours — with zero commitment required.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#booking-form"
                onClick={scrollToBookingForm}
                className="btn-amber"
              >
                Book Your Free Visit <ArrowRight size={14} />
              </a>
              {primaryPhone ? (
                <a href={primaryPhone.href} className="btn-ghost-light">
                  Call Us Now
                </a>
              ) : businessEmail ? (
                <a href={`mailto:${businessEmail}`} className="btn-ghost-light">
                  Email Us
                </a>
              ) : (
                <Link to="/contact" className="btn-ghost-light">
                  Contact Us
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          VALUE PROPOSITIONS — 3-column trust strip
      ═══════════════════════════════════════════════════════════════ */}
      <section className="bg-obsidian py-14">
        <div className="container-site">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 md:divide-x md:divide-white/[0.08]">
            {VALUE_PROPS.map(({ icon: Icon, title, desc }, i) => (
              <div key={title} className="reveal px-6 md:px-8 py-6 md:py-0" style={{ transitionDelay: `${i * 90}ms` }}>
                <Icon size={22} className="text-amber mb-3" />
                <h2 className="font-display font-bold text-sm text-white mb-2">{title}</h2>
                <p className="text-xs text-white/70 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          DEDICATED BOOKING FORM — immediate conversion anchor
      ═══════════════════════════════════════════════════════════════ */}
      <section
        id="booking-form"
        className="section-pad bg-alabaster scroll-mt-20"
        aria-labelledby="booking-form-heading"
      >
        <div className="container-site">
          <div className="max-w-3xl mb-10 md:mb-12 reveal">
            <span className="micro-label text-amber block mb-3">• Request a Site Visit</span>
            <h2
              id="booking-form-heading"
              className="font-display text-display-md font-bold text-obsidian leading-tight tracking-tight mb-4"
            >
              Book Your Free Site Visit
            </h2>
            <div className="w-10 h-px bg-amber mb-5" />
            <p className="text-stone text-sm leading-relaxed max-w-2xl">
              Share your property details and preferred schedule below. Once submitted, our design desk receives your brief directly and reaches out within 24 hours to confirm the inspection.
            </p>
          </div>

          <div className="max-w-5xl">
            <SiteVisitForm />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          PROCESS STEPS — crisp white section
      ═══════════════════════════════════════════════════════════════ */}
      <section className="section-pad bg-white">
        <div className="container-site">
          <div className="reveal text-center mb-14">
            <span className="micro-label text-amber block mb-3">• The Process</span>
            <h2 className="font-display text-display-md font-bold text-obsidian leading-tight tracking-tight">
              Simple. Transparent. Free.
            </h2>
            <div className="w-10 h-px bg-amber mx-auto mt-4" />
            <p className="mt-5 text-sm text-stone leading-relaxed max-w-lg mx-auto">
              From your first request to receiving a detailed quotation, our site visit process is designed to be easy, informative and without obligation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SITE_VISIT_STEPS.map(({ step, title, desc }, i) => {
              const Icon = STEP_ICONS[i];
              return (
                <div key={step} className="reveal group" style={{ transitionDelay: `${i * 90}ms` }}>
                  <div className="relative bg-alabaster p-8 h-full border-b-2 border-transparent group-hover:border-amber transition-colors duration-300">
                    <span
                      className="absolute top-5 right-5 font-display font-bold text-obsidian/[0.06] select-none pointer-events-none"
                      style={{ fontSize: '4rem', lineHeight: 1 }}
                      aria-hidden="true"
                    >
                      {step}
                    </span>
                    <div className="w-12 h-12 border border-amber flex items-center justify-center mb-5 group-hover:bg-amber transition-colors duration-300">
                      <Icon size={20} className="text-amber group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h3 className="font-display font-bold text-sm text-obsidian mb-2">{title}</h3>
                    <p className="text-xs text-stone leading-relaxed">{desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          WHAT TO EXPECT — image + copy (before dark obsidian Footer)
      ═══════════════════════════════════════════════════════════════ */}
      <section className="section-pad bg-alabaster">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="reveal relative overflow-hidden aspect-[4/3]">
              <img
                src={IMG.visit}
                alt="Completed fluted walnut crockery unit and kitchen view by I Square Spaces"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'linear-gradient(to right, rgba(18,18,18,0.35) 0%, transparent 55%)' }}
              />
              <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-amber -z-10" />
            </div>

            <div className="reveal">
              <span className="micro-label text-amber block mb-3">• Site Visit</span>
              <h2 className="font-display text-display-md font-bold text-obsidian leading-tight tracking-tight mb-4">
                What to Expect During Your Visit
              </h2>
              <div className="w-10 h-px bg-amber mb-6" />
              <div className="space-y-5 text-stone text-sm leading-relaxed">
                <p>Your site visit is conducted by an experienced I Square Spaces designer who will spend time understanding not just the physical dimensions of your space, but how you want to live and work in it.</p>
                <p>We will take measurements, photograph key areas, discuss material and style preferences and answer any questions you may have about our process, timeline and approach.</p>
                <p>Within 48 hours of the visit, you will receive a detailed, itemised quotation with no hidden costs — giving you a clear picture of the investment involved before any commitment is made.</p>
              </div>
              <div className="flex flex-wrap gap-3 mt-8">
                <a
                  href="#booking-form"
                  onClick={scrollToBookingForm}
                  className="btn-primary"
                >
                  Confirm Your Site Visit <ArrowRight size={14} />
                </a>
                <Link to="/services" className="btn-ghost-dark">
                  Explore Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
