import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/config';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openPath, setOpenPath] = useState(null);
  const { pathname } = useLocation();
  const menuOpen = openPath === pathname;
  const closeMenu = () => setOpenPath(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  // Close mobile drawer on Escape or when resizing up to desktop breakpoint
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpenPath(null);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpenPath(null);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  /*
   * Always-on glass blur.
   * - At top of any route (not scrolled, menu closed): dark frosted glass + white links
   * - Scrolled: light frosted glass + charcoal links
   * - Mobile menu open: solid obsidian header bar matching the full-screen drawer
   */
  const atHeroTop = !scrolled && !menuOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-elegant border-b
          ${menuOpen
            ? 'bg-[#121212] border-white/10'
            : atHeroTop
              ? 'bg-black/20 backdrop-blur-lg border-white/10'
              : 'bg-white/[0.92] backdrop-blur-lg border-obsidian/[0.08] shadow-sm'
          }`}
      >
        <div className="container-site">
          <div className="flex items-center justify-between h-[68px] md:h-[80px]">

            {/* ── Logo — overhangs bottom border unscrolled, tucks in when scrolled or menu open ── */}
            <div className="flex-shrink-0 w-20 md:w-28 flex items-center">
              <Link
                to="/"
                onClick={closeMenu}
                aria-label="I Square Spaces — Home"
                className={`relative z-50 block flex-shrink-0 transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber
                  ${atHeroTop ? 'translate-y-1/3' : 'translate-y-0'}`}
              >
                <img
                  src="/logo.png"
                  alt="I Square Spaces"
                  className={`block object-contain object-left w-auto transition-all duration-300 ease-out
                    ${atHeroTop ? 'h-20 md:h-28' : 'h-12 md:h-14'}`}
                  style={{ maxWidth: '160px' }}
                />
              </Link>
            </div>

            {/* ── Desktop nav ── */}
            <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main navigation">
              {NAV_LINKS.map(({ label, path }) => (
                <NavLink
                  key={path}
                  to={path}
                  className={({ isActive }) =>
                    `px-3.5 py-2 text-[11px] font-semibold tracking-micro uppercase
                     transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber
                     ${atHeroTop
                       ? 'text-white/90 hover:text-white'
                       : 'text-charcoal hover:text-amber'
                     }
                     ${isActive ? '!text-amber' : ''}`
                  }
                >
                  {label}
                </NavLink>
              ))}
            </nav>

            {/* ── CTA + hamburger ── */}
            <div className="flex items-center gap-3">
              <Link
                to="/site-visit"
                className={`hidden lg:inline-flex items-center gap-1.5
                  text-[11px] font-semibold tracking-micro uppercase
                  px-5 py-2.5 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber
                  ${atHeroTop
                    ? 'bg-amber text-white hover:bg-amber-dark'
                    : 'bg-obsidian text-white hover:bg-amber'
                  }`}
              >
                Book Site Visit
              </Link>
              <button
                type="button"
                className={`lg:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center -mr-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber
                  ${menuOpen || atHeroTop ? 'text-white' : 'text-charcoal'}`}
                onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation-drawer"
              >
                {menuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── Mobile full-screen overlay drawer ──
          Rendered as a sibling of <header> so backdrop-blur-lg on <header>
          cannot trap this `position: fixed` layer inside the 68px header box. */}
      <div
        id="mobile-navigation-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`lg:hidden fixed inset-0 z-40 bg-[#121212] overflow-y-auto
          pt-[68px] md:pt-[80px]
          transition-all duration-300 ease-out
          ${menuOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto visible'
            : 'opacity-0 -translate-y-2 pointer-events-none invisible'
          }`}
      >
        <div className="min-h-full flex flex-col justify-between px-5 sm:px-8 pt-4 sm:pt-6 pb-6 sm:pb-10">
          <nav className="flex flex-col" aria-label="Mobile navigation">
            {NAV_LINKS.map(({ label, path }, i) => (
              <NavLink
                key={path}
                to={path}
                onClick={closeMenu}
                style={{ transitionDelay: menuOpen ? `${i * 35}ms` : '0ms' }}
                className={({ isActive }) =>
                  `min-h-[48px] sm:min-h-[52px] py-3 sm:py-3.5 flex items-center justify-between
                   text-sm font-semibold tracking-micro uppercase
                   border-b border-white/10 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber
                   ${isActive
                     ? 'text-amber'
                     : 'text-white/90 hover:text-amber'
                   }`
                }
              >
                <span>{label}</span>
                <span className="text-[10px] text-white/50 font-mono">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </NavLink>
            ))}
          </nav>

          <div className="pt-5 sm:pt-8">
            <Link
              to="/site-visit"
              onClick={closeMenu}
              className="btn-amber w-full min-h-[48px] justify-center text-center"
            >
              Book a Site Visit
            </Link>
            <p className="mt-3 sm:mt-4 text-center text-[11px] text-white/65 tracking-wide">
              Free Site Visit · 48-Hour Quotation
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
