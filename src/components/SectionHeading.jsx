import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * Reusable section heading — updated for new editorial palette.
 * Supports 'left' | 'center' alignment.
 */
export default function SectionHeading({
  label,
  title,
  subtitle,
  align = 'left',
  linkTo,
  linkLabel = 'View all',
  className = '',
  light = false,  // true → white text (for dark section backgrounds)
}) {
  const centered = align === 'center';

  return (
    <div className={`${centered ? 'text-center' : ''} ${className}`}>
      {label && (
        <span className="micro-label text-amber block mb-3">{label}</span>
      )}
      <h2
        className={`font-display text-display-md font-bold leading-tight tracking-tight
          ${light ? 'text-white' : 'text-obsidian'}`}
      >
        {title}
      </h2>
      <div className={`w-10 h-px bg-amber mt-4 ${centered ? 'mx-auto' : ''}`} />
      {subtitle && (
        <p className={`mt-5 text-sm leading-relaxed max-w-2xl ${centered ? 'mx-auto' : ''}
          ${light ? 'text-white/50' : 'text-stone'}`}>
          {subtitle}
        </p>
      )}
      {linkTo && (
        <Link
          to={linkTo}
          className={`inline-flex items-center gap-2 mt-6 text-xs font-semibold tracking-micro uppercase transition-colors group
            ${light ? 'text-white/60 hover:text-amber' : 'text-obsidian hover:text-amber'}`}
        >
          {linkLabel}
          <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
