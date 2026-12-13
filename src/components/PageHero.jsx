import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

/**
 * PageHero — shared hero banner for all inner pages.
 * Always uses a full-bleed background image with a purposeful gradient scrim
 * so text stays legible over any interior photography.
 *
 * Props:
 *   title        — h1 string
 *   subtitle     — optional supporting copy
 *   breadcrumb   — [{label, path?}] array
 *   image        — URL (local public/ or ImageKit)
 *   compact      — slightly shorter height variant
 *   dark         — force dark bottom fade (default: alabaster)
 */
export default function PageHero({
  title,
  subtitle,
  breadcrumb,
  image,
  compact = false,
  bottomFade = 'alabaster', // 'alabaster' | 'white' | 'obsidian' | 'none'
}) {
  const fadeColors = {
    alabaster: 'from-[#F6F6F4]',
    white:     'from-white',
    obsidian:  'from-[#121212]',
    none:      '',
  };
  const fadeClass = fadeColors[bottomFade] ?? fadeColors.alabaster;

  return (
    <section
      className={`relative flex items-end overflow-hidden
        ${compact ? 'min-h-[48vh]' : 'min-h-[60vh]'}`}
      aria-label={title}
    >
      {/* ── Background image with layered scrim ── */}
      <div className="absolute inset-0">
        {image && (
          <img
            src={image}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover"
          />
        )}
        {/* Primary scrim: strong bottom-to-top gradient for text contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(18,18,18,0.88) 0%, rgba(18,18,18,0.50) 45%, rgba(18,18,18,0.20) 100%)',
          }}
        />
        {/* Secondary tint: subtle overall darkness so bright images don't blow out */}
        <div className="absolute inset-0 bg-obsidian/15" />
      </div>

      {/* Amber left accent strip */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber z-10" />

      {/* ── Content ── */}
      <div className="container-site relative z-10 pb-16 pt-32 md:pt-40">
        {/* Breadcrumb */}
        {breadcrumb && (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex items-center flex-wrap gap-1.5 micro-label text-white/65">
              {breadcrumb.map((crumb, i) => (
                <li key={i} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight size={10} className="text-white/45" />}
                  {crumb.path ? (
                    <Link to={crumb.path} className="hover:text-amber transition-colors">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-white/90">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <h1 className="font-display text-display-lg font-bold text-white leading-tight tracking-tight max-w-2xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-white/75 text-sm md:text-base leading-relaxed max-w-xl">
            {subtitle}
          </p>
        )}
      </div>

      {/* ── Bottom fade into page background ── */}
      {bottomFade !== 'none' && (
        <div
          className={`absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t ${fadeClass} to-transparent pointer-events-none`}
        />
      )}
    </section>
  );
}
