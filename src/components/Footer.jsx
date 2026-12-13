import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import SocialIcon from './SocialIcon';
import {
  BUSINESS,
  NAV_LINKS,
  getActiveSocials,
  getBusinessAddress,
  getBusinessEmail,
  getBusinessPhones,
} from '../data/config';

// Ornamental monogram line-art SVG (low-opacity background element)
function OrnamentBg() {
  return (
    <svg
      className="ornament-bg absolute right-12 top-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none select-none"
      width="320" height="320" viewBox="0 0 320 320" fill="none"
      aria-hidden="true"
    >
      <rect x="1" y="1" width="318" height="318" stroke="white" strokeWidth="1.5" />
      <rect x="20" y="20" width="280" height="280" stroke="white" strokeWidth="0.75" />
      <text
        x="50%" y="54%" dominantBaseline="middle" textAnchor="middle"
        fontSize="160" fontFamily="'Plus Jakarta Sans', Inter, sans-serif" fontWeight="700"
        fill="white" letterSpacing="-10"
      >
        IS
      </text>
    </svg>
  );
}

const CURRENT_YEAR = new Date().getFullYear();

const FOOTER_SERVICE_LINKS = [
  { label: 'Residential Design', to: '/services#residential' },
  { label: 'Commercial Design', to: '/services#commercial' },
  { label: 'Modular Kitchens', to: '/services#modular-kitchen' },
  { label: 'Bedroom & Living', to: '/services#bedroom-living' },
  { label: 'Complete Homes', to: '/services#complete-home' },
  { label: 'Design Training', to: '/training' },
];

export default function Footer() {
  const activeSocials = getActiveSocials();
  const phones = getBusinessPhones();
  const email = getBusinessEmail();
  const address = getBusinessAddress();

  return (
    <footer className="relative bg-obsidian text-white/70 overflow-hidden">
      <OrnamentBg />

      {/* Top content */}
      <div className="relative border-b border-white/10">
        <div className="container-site py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

            {/* Brand */}
            <div className="lg:col-span-1">
              <Link to="/" aria-label="I Square Spaces" className="inline-block mb-5">
                <img
                  src="/logo.png"
                  alt="I Square Spaces"
                  className="h-16 w-auto object-contain"
                />
              </Link>
              <p className="text-sm leading-relaxed text-white/70 mb-6 max-w-xs">
                {BUSINESS.shortDesc}
              </p>
              {activeSocials.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {activeSocials.map(({ key, label, url }) => (
                    <a
                      key={key}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`I Square Spaces on ${label}`}
                      title={label}
                      className="w-11 h-11 border border-white/15 flex items-center justify-center text-white/80 hover:text-white hover:bg-amber hover:border-amber transition-all duration-300"
                    >
                      <SocialIcon name={key} size={16} />
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Navigation */}
            <div>
              <h3 className="micro-label text-white/60 mb-5">Navigation</h3>
              <ul className="space-y-3">
                {NAV_LINKS.map(({ label, path }) => (
                  <li key={path}>
                    <Link
                      to={path}
                      className="text-sm text-white/75 hover:text-amber transition-colors duration-200 inline-flex items-center gap-1.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber"
                    >
                      <span className="w-0 group-hover:w-3 h-px bg-amber transition-all duration-300 overflow-hidden" />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="micro-label text-white/60 mb-5">Services</h3>
              <ul className="space-y-3 text-sm text-white/75">
                {FOOTER_SERVICE_LINKS.map(({ label, to }) => (
                  <li key={label}>
                    <Link
                      to={to}
                      className="hover:text-amber transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="micro-label text-white/60 mb-5">Contact</h3>
              <ul className="space-y-4 text-sm">
                {phones.map((phoneItem) => (
                  <li key={phoneItem.key} className="flex items-start gap-3">
                    <Phone size={14} className="mt-1 shrink-0 text-amber" />
                    <a
                      href={phoneItem.href}
                      className="text-white/70 hover:text-white transition-colors py-0.5 inline-block"
                    >
                      {phoneItem.value}
                    </a>
                  </li>
                ))}
                {email && (
                  <li className="flex items-start gap-3">
                    <Mail size={14} className="mt-1 shrink-0 text-amber" />
                    <a
                      href={`mailto:${email}`}
                      className="text-white/70 hover:text-white transition-colors break-all py-0.5 inline-block"
                    >
                      {email}
                    </a>
                  </li>
                )}
                {address && (
                  <li className="flex items-start gap-3">
                    <MapPin size={14} className="mt-1 shrink-0 text-amber" />
                    <span className="text-white/55">{address}</span>
                  </li>
                )}
                {phones.length === 0 && !email && !address && (
                  <li className="text-white/55 text-xs italic">Contact details to be added.</li>
                )}
              </ul>

              {/* CTA */}
              <Link
                to="/site-visit"
                className="inline-flex items-center gap-2 mt-7 py-2 text-xs font-semibold tracking-micro uppercase text-amber hover:text-white transition-colors group"
              >
                Book a Site Visit
                <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="container-site py-5">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <span>© {CURRENT_YEAR} {BUSINESS.name}. All rights reserved.</span>
          <span className="tracking-wide">Designing Spaces · Defining Lives · I Square Spaces</span>
        </div>
      </div>
    </footer>
  );
}
