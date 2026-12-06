import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/config';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  /*
   * Always-on glass blur.
   * - At top of hero (not scrolled, not menu-open): white/5 — almost transparent glass
   * - Scrolled or on inner pages: white/90 — solid enough for readability
   * We drop the separate `transparent` mode so the navbar always has the
   * backdrop-filter glass treatment applied.
   */
  // White links at top of ANY route; switches to black once scrolled.
  const atHeroTop = !scrolled && !menuOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-elegant
        backdrop-blur-lg border-b
        ${atHeroTop
          ? 'bg-black/20 border-white/10'
          : 'bg-white/92 border-obsidian/8 shadow-sm'
        }`}
    >
      <div className="container-site">
        <div className="flex items-center justify-between h-[68px] md:h-[80px]">

          {/* ── Logo — overhangs bottom border unscrolled, tucks in when scrolled ── */}
          <div className="flex-shrink-0 w-20 md:w-28 flex items-center">
            <Link
              to="/"
              aria-label="I Square Spaces — Home"
              className={`relative z-50 block flex-shrink-0 transition-all duration-300 ease-out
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
                   transition-colors duration-200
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
                px-5 py-2.5 transition-all duration-300
                ${atHeroTop
                  ? 'bg-amber text-white hover:bg-amber-dark'
                  : 'bg-obsidian text-white hover:bg-amber'
                }`}
            >
              Book Site Visit
            </Link>
            <button
              className={`lg:hidden p-2 transition-colors
                ${atHeroTop ? 'text-white' : 'text-charcoal'}`}
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile full-screen drawer ── */}
      <div
        className={`lg:hidden fixed inset-0 top-[68px] md:top-[80px] z-40
          transition-all duration-400 ease-elegant
          ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        style={{ background: '#121212' }}
      >
        <nav className="flex flex-col px-6 pt-8 pb-10" aria-label="Mobile navigation">
          {NAV_LINKS.map(({ label, path }, i) => (
            <NavLink
              key={path}
              to={path}
              style={{ transitionDelay: menuOpen ? `${i * 40}ms` : '0ms' }}
              className={({ isActive }) =>
                `py-4 text-sm font-semibold tracking-micro uppercase
                 border-b border-white/10 text-white/70
                 transition-colors hover:text-amber
                 ${isActive ? '!text-amber' : ''}`
              }
            >
              {label}
            </NavLink>
          ))}
          <Link to="/site-visit" className="mt-8 btn-amber text-center justify-center">
            Book a Site Visit
          </Link>
        </nav>
      </div>
    </header>
  );
}
