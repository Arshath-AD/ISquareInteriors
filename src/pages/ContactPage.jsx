import { Phone, Mail, MapPin, MessageCircle, Share2, Globe, Rss, ExternalLink } from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import { BUSINESS } from '../data/config';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const SOCIAL = [
  { key: 'instagram', icon: Share2,       label: 'Instagram' },
  { key: 'facebook',  icon: Globe,        label: 'Facebook'  },
  { key: 'youtube',   icon: Rss,          label: 'YouTube'   },
  { key: 'linkedin',  icon: ExternalLink, label: 'LinkedIn'  },
];

function ContactItem({ icon: Icon, label, value, href }) {
  const content = (
    <div className="flex items-start gap-4">
      <div className="w-11 h-11 border border-amber flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-amber transition-colors duration-300">
        <Icon size={18} className="text-amber group-hover:text-white transition-colors duration-300" />
      </div>
      <div>
        <p className="micro-label text-amber mb-1">{label}</p>
        <p className="text-obsidian font-medium text-sm leading-relaxed">{value}</p>
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} className="group block hover:opacity-90 transition-opacity">
        {content}
      </a>
    );
  }
  return <div className="group">{content}</div>;
}

export default function ContactPage() {
  useScrollReveal();

  const hasPhone   = BUSINESS.phone   !== '[PLACEHOLDER — Add phone number]';
  const hasEmail   = BUSINESS.email   !== '[PLACEHOLDER — Add email address]';
  const hasAddress = BUSINESS.address !== '[PLACEHOLDER — Add business address]';
  const activeSocials = SOCIAL.filter(({ key }) => BUSINESS.social[key]);

  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="We'd love to hear about your project. Get in touch and let's start a conversation."
        breadcrumb={[{ label: 'Home', path: '/' }, { label: 'Contact' }]}
        image="/Landscape/lans2.jpeg"
        bottomFade="alabaster"
      />

      <section className="section-pad bg-alabaster">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

            {/* Contact details */}
            <div className="reveal space-y-10">
              <SectionHeading label="Get In Touch" title="Reach Out to Us" />
              <div className="space-y-7">
                {hasPhone && (
                  <ContactItem icon={Phone} label="Phone" value={BUSINESS.phone} href={`tel:${BUSINESS.phone}`} />
                )}
                {BUSINESS.whatsapp && (
                  <ContactItem
                    icon={MessageCircle}
                    label="WhatsApp"
                    value="Chat with us on WhatsApp"
                    href={`https://wa.me/${BUSINESS.whatsapp.replace(/\D/g, '')}`}
                  />
                )}
                {hasEmail && (
                  <ContactItem icon={Mail} label="Email" value={BUSINESS.email} href={`mailto:${BUSINESS.email}`} />
                )}
                {hasAddress && (
                  <ContactItem icon={MapPin} label="Studio Address" value={BUSINESS.address} />
                )}
                {!hasPhone && !hasEmail && !hasAddress && (
                  <p className="text-stone italic text-sm">
                    Contact details will be added shortly. Please check back soon.
                  </p>
                )}
              </div>

              {/* Social links */}
              {activeSocials.length > 0 && (
                <div>
                  <p className="micro-label text-amber mb-4">Follow Us</p>
                  <div className="flex gap-2">
                    {activeSocials.map(({ key, icon: Icon, label }) => (
                      <a
                        key={key}
                        href={BUSINESS.social[key]}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        className="w-10 h-10 border border-obsidian/20 flex items-center justify-center hover:bg-obsidian hover:border-obsidian hover:text-white transition-all duration-300 text-obsidian"
                      >
                        <Icon size={15} />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick action */}
              <div className="border-t border-obsidian/10 pt-8">
                <p className="text-sm text-stone mb-4 leading-relaxed">
                  Want to start a project? The fastest way is to book a free site visit — we'll come to you, understand your space, and provide a detailed quotation within 48 hours.
                </p>
                <Link to="/site-visit" className="btn-primary">
                  Book a Free Site Visit <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            {/* Studio info panel */}
            <div className="reveal">
              <div className="bg-obsidian p-10 md:p-12 h-full flex flex-col justify-between min-h-[380px] relative overflow-hidden">
                {/* Ornamental monogram */}
                <svg
                  className="ornament-bg absolute right-4 bottom-4 opacity-[0.06]"
                  width="200" height="200" viewBox="0 0 200 200" fill="none" aria-hidden="true"
                >
                  <rect x="1" y="1" width="198" height="198" stroke="white" strokeWidth="1" />
                  <text x="50%" y="55%" dominantBaseline="middle" textAnchor="middle"
                    fontSize="100" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="700"
                    fill="white" letterSpacing="-5">IS</text>
                </svg>

                <div className="relative z-10">
                  <span className="micro-label text-amber block mb-3">Studio</span>
                  <h3 className="font-display text-display-sm font-bold text-white mb-4">
                    Visit Our Studio
                  </h3>
                  <p className="text-white/50 leading-relaxed text-sm">
                    {hasAddress
                      ? BUSINESS.address
                      : 'Our studio address will be listed here. Please contact us to arrange an in-studio consultation.'
                    }
                  </p>
                </div>

                <div className="relative z-10 border-t border-white/10 pt-6 mt-auto">
                  <p className="text-xs text-white/35 tracking-wide">
                    Monday – Saturday &nbsp;·&nbsp; By appointment
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
