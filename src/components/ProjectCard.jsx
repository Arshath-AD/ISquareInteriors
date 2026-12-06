import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * Project card — updated for the new editorial palette.
 */
export default function ProjectCard({ project, className = '' }) {
  return (
    <article
      className={`group relative overflow-hidden bg-white card-lift ${className}`}
      aria-label={project.title}
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-elegant group-hover:scale-105"
        />
        {/* Gradient overlay */}
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{ background: 'linear-gradient(to top, rgba(18,18,18,0.6) 0%, transparent 55%)' }}
        />
        {/* Category badge */}
        <span className="absolute top-4 left-4 bg-obsidian text-white text-[10px] font-semibold tracking-micro uppercase px-3 py-1">
          {project.category}
        </span>
        {/* Amber bottom hover line */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
      </div>

      {/* Content */}
      <div className="p-5 md:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display font-bold text-base text-obsidian leading-snug mb-1">
              {project.title}
            </h3>
            <p className="micro-label text-stone/60">
              {project.location} · {project.year}
            </p>
          </div>
        </div>
        {project.description && (
          <p className="mt-3 text-xs text-stone leading-relaxed line-clamp-2">
            {project.description}
          </p>
        )}
        <Link
          to={`/projects/${project.id}`}
          className="inline-flex items-center gap-1.5 mt-4 text-xs font-semibold tracking-micro uppercase text-obsidian hover:text-amber transition-colors group/link"
        >
          View Project
          <ArrowRight size={12} className="transition-transform duration-300 group-hover/link:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
