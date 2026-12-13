import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section
      className="min-h-screen flex items-center justify-center bg-obsidian text-white relative overflow-hidden pt-28 pb-20"
      aria-label="Page Not Found"
    >
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber" />
      <div className="container-site text-center relative z-10">
        <span className="micro-label text-amber block mb-4">• Error 404</span>
        <h1 className="font-display text-display-xl font-bold text-white leading-tight tracking-tight mb-4">
          Page Not Found
        </h1>
        <p className="text-white/70 text-sm md:text-base max-w-md mx-auto mb-8 leading-relaxed">
          The page you are looking for does not exist or may have been moved.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link to="/" className="btn-amber">
            Return Home <ArrowRight size={15} />
          </Link>
          <Link to="/projects" className="btn-ghost-light">
            Explore Projects
          </Link>
        </div>
      </div>
    </section>
  );
}
