import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { BUSINESS } from '../data/config';

const ROUTE_META = {
  '/': {
    title: 'I Square Spaces — Interior Design & Training Studio',
    description:
      'I Square Spaces is an interior design and training studio crafting bespoke residential and commercial interiors, modular kitchens, wardrobes, and practical studio training.',
  },
  '/about': {
    title: 'About Us | I Square Spaces',
    description:
      'Discover I Square Spaces — our design philosophy, values, and approach to crafting functional, enduring residential and commercial interiors.',
  },
  '/services': {
    title: 'Interior Design Services | I Square Spaces',
    description:
      'Explore residential interiors, commercial spaces, modular kitchens, custom bedrooms & living rooms, and complete turnkey home interior solutions.',
  },
  '/projects': {
    title: 'Projects Portfolio | I Square Spaces',
    description:
      'Browse completed residential living rooms, modular kitchens, and custom bedroom wardrobe interiors by I Square Spaces.',
  },
  '/training': {
    title: 'Interior Design Training Programme | I Square Spaces',
    description:
      'Hands-on interior design training covering design fundamentals, AutoCAD, SketchUp, 3ds Max, V-Ray, live project exposure, and portfolio development.',
  },
  '/site-visit': {
    title: 'Book a Free Site Visit | I Square Spaces',
    description:
      'Schedule a complimentary interior design site visit and receive a transparent, itemised quotation within 48 hours.',
  },
  '/contact': {
    title: 'Contact Us | I Square Spaces',
    description:
      'Get in touch with I Square Spaces to discuss your home or commercial interior project, studio training, or schedule a site visit.',
  },
};

function upsertHeadMeta(selector, createFn, content) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = createFn();
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function RootLayout({ children }) {
  const { pathname, hash } = useLocation();

  // Scroll cleanly to #hash targets or top on route change
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  // Update per-route document metadata & canonical URL
  useEffect(() => {
    if (pathname.startsWith('/projects/') && pathname !== '/projects') {
      return;
    }

    const meta = ROUTE_META[pathname] || {
      title: 'Page Not Found | I Square Spaces',
      description: ROUTE_META['/'].description,
    };

    document.title = meta.title;
    upsertHeadMeta(
      'meta[name="description"]',
      () => {
        const tag = document.createElement('meta');
        tag.setAttribute('name', 'description');
        return tag;
      },
      meta.description,
    );

    const canonicalUrl = `${BUSINESS.siteUrl}${pathname === '/' ? '/' : pathname}`;
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    upsertHeadMeta(
      'meta[property="og:url"]',
      () => {
        const tag = document.createElement('meta');
        tag.setAttribute('property', 'og:url');
        return tag;
      },
      canonicalUrl,
    );
  }, [pathname]);

  return (
    <div className="flex flex-col min-h-screen overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-amber focus:text-white focus:px-4 focus:py-2.5 focus:text-xs focus:font-semibold focus:tracking-micro focus:uppercase focus:shadow-lg"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
