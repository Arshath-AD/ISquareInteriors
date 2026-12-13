import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import SocialIcon from '../components/SocialIcon';
import {
  BUSINESS,
  getActiveSocials,
  getBusinessAddress,
  getBusinessEmail,
  getBusinessPhones,
  hasConfiguredText,
} from '../data/config';
import { PAGE_IMAGES } from '../data/images';
import { useScrollReveal } from '../hooks/useScrollReveal';

function ContactItem({ icon: Icon, label, value, href, hint }) {
  const content = (
    <div className="flex items-start gap-4 py-1">
      <div className="w-11 h-11 border border-amber flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-amber transition-colors duration-300">
        <Icon size={18} className="text-amber group-hover:text-white transition-colors duration-300" />
      </div>
      <div className="min-w-0">
        <p className="micro-label text-amber mb-1">{label}</p>
        <p className="text-obsidian font-medium text-sm leading-relaxed break-all sm:break-normal">
          {value}
        </p>
        {hint && <p className="text-xs text-stone mt-0.5">{hint}</p>}
      </div>
    </div>
  );

  if (href) {
    return (
      <a
        href={href}
        className="group block min-h-[44px] hover:opacity-90 transition-opacity"
      >
        {content}
      </a>
    );
  }
  return <div className="group">{content}</div>;
}

export default function ContactPage() {
  useScrollReveal();

  const phones = getBusinessPhones();
  const email = getBusinessEmail();
  const address = getBusinessAddress();
  const activeSocials = getActiveSocials();
  const hasWhatsapp = hasConfiguredText(BUSINESS.whatsapp);

  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="We'd love to hear about your project. Get in touch and let's start a conversation."
        breadcrumb={[{ label: 'Home', path: '/' }, { label: 'Contact' }]}
        image={PAGE_IMAGES.contactHero}
        bottomFade="alabaster"
      />

      <section className="section-pad bg-alabaster">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

            {/* Contact details */}
            <div className="reveal space-y-10">
              <SectionHeading label="Get In Touch" title="Reach Out to Us" />

              <div className="space-y-6">
                {email && (
                  <ContactItem
                    icon={Mail}
                    label="Email"
                    value={email}
                    href={`mailto:${email}`}
                    hint="Click to send us an email directly"
                  />
                )}

                {phones.length > 0 ? (
                  phones.map((phoneItem) => (
                    <ContactItem
                      key={phoneItem.key}
                      icon={Phone}
                      label={phones.length > 1 ? phoneItem.label : 'Phone'}
                      value={phoneItem.value}
                      href={phoneItem.href}
                    />
                  ))
                ) : (
                  <ContactItem
                    icon={Phone}
                    label="Phone Numbers"
                    value="Phone numbers will be updated shortly"
                    hint="In the meantime, please email us or book a site visit below."
                  />
                )}

                {hasWhatsapp && (
                  <ContactItem
                    icon={MessageCircle}
                    label="WhatsApp"
                    value="Chat with us on WhatsApp"
                    href={`https://wa.me/${BUSINESS.whatsapp.replace(/\D/g, '')}`}
                  />
                )}

                {address && (
                  <ContactItem icon={MapPin} label="Studio Address" value={address} />
                )}
              </div>

              {/* Social links */}
              {activeSocials.length > 0 && (
                <div>
                  <p className="micro-label text-amber mb-4">Follow Us</p>
                  <div className="flex flex-wrap gap-2.5">
                    {activeSocials.map(({ key, label, url }) => (
                      <a
                        key={key}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Follow I Square Spaces on ${label}`}
                        className="inline-flex items-center gap-2.5 px-4 py-2.5 min-h-[44px] border border-obsidian/20 bg-white text-obsidian text-xs font-semibold tracking-wider uppercase hover:bg-obsidian hover:border-obsidian hover:text-white transition-all duration-300"
                      >
                        <SocialIcon name={key} size={15} />
                        <span>{label}</span>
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
                <Link to="/site-visit" className="btn-primary w-full sm:w-auto justify-center min-h-[48px]">
                  Book a Free Site Visit <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            {/* Studio info panel */}
            <div className="reveal">
              <div className="bg-obsidian p-8 sm:p-10 md:p-12 h-full flex flex-col justify-between min-h-[380px] relative overflow-hidden">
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
                  <p className="text-white/75 leading-relaxed text-sm mb-6">
                    {address
                      ? address
                      : 'Our studio address will be listed here. Please email us to arrange an in-studio consultation.'
                    }
                  </p>
                  {email && (
                    <a
                      href={`mailto:${email}`}
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-amber hover:text-white transition-colors break-all py-1"
                    >
                      <Mail size={14} className="shrink-0" />
                      {email}
                    </a>
                  )}
                </div>

                <div className="relative z-10 border-t border-white/10 pt-6 mt-8">
                  <p className="text-xs text-white/65 tracking-wide">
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
