import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BUSINESS, PROJECTS } from '../data/config';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function ProjectDetailPage() {
  const { id } = useParams();
  const project = PROJECTS.find((p) => p.id === id);
  useScrollReveal(id);

  useEffect(() => {
    document.title = project
      ? `${project.title} | Projects | I Square Spaces`
      : 'Project Not Found | I Square Spaces';
    const canonical = document.head.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute(
        'href',
        project ? `${BUSINESS.siteUrl}/projects/${project.id}` : `${BUSINESS.siteUrl}/projects`,
      );
    }
  }, [project]);

  if (!project) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-obsidian text-white pt-28 pb-20">
        <div className="container-site text-center">
          <span className="micro-label text-amber block mb-3">• Error 404</span>
          <h1 className="font-display text-display-md font-bold text-white mb-4">Project Not Found</h1>
          <p className="text-white/70 text-sm mb-8 max-w-md mx-auto">
            This project could not be found in our portfolio. Explore our completed residential interiors below.
          </p>
          <Link to="/projects" className="btn-amber">Back to Projects</Link>
        </div>
      </section>
    );
  }

  const related = PROJECTS.filter((p) => p.id !== project.id && p.category === project.category).slice(0, 2);

  return (
    <>
      {/* ── Full-bleed hero image with gradient scrim ── */}
      <div className="relative h-[70vh] min-h-[420px] overflow-hidden mt-[68px] md:mt-[80px]">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
        />
        {/* Layered scrims */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, rgba(18,18,18,0.90) 0%, rgba(18,18,18,0.40) 50%, rgba(18,18,18,0.10) 100%)' }}
        />
        <div className="absolute inset-0 bg-obsidian/10" />

        {/* Amber left strip */}
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber z-10" />

        {/* Text at bottom */}
        <div className="absolute bottom-10 left-0 right-0 container-site text-white z-10">
          <span className="micro-label text-amber block mb-2">{project.category}</span>
          <h1 className="font-display text-display-lg font-bold text-white leading-tight tracking-tight">
            {project.title}
          </h1>
        </div>
      </div>

      {/* ── Project content ── */}
      <section className="section-pad bg-alabaster">
        <div className="container-site">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-micro uppercase text-stone hover:text-amber transition-colors mb-10"
          >
            <ArrowLeft size={13} /> Back to Projects
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Description */}
            <div className="lg:col-span-2 reveal">
              <h2 className="font-display text-display-sm font-bold text-obsidian mb-5">Project Overview</h2>
              <p className="text-stone text-sm leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-2 mt-8">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="micro-label px-3 py-1.5 border border-obsidian/15 text-obsidian"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Meta sidebar */}
            <div className="reveal border-l-2 border-amber pl-8 space-y-6 h-fit">
              {[
                { label: 'Category',  value: project.category },
                { label: 'Location',  value: project.location },
                { label: 'Year',      value: project.year },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="micro-label text-amber mb-1">{label}</p>
                  <p className="font-display font-semibold text-sm text-obsidian">{value}</p>
                </div>
              ))}
              <Link to="/site-visit" className="btn-primary w-full justify-center mt-4">
                Book a Site Visit <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Related projects ── */}
      {related.length > 0 && (
        <section className="pb-24 bg-alabaster">
          <div className="container-site">
            <div className="border-t border-obsidian/10 pt-12">
              <span className="micro-label text-amber block mb-6 reveal">Related Projects</span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {related.map((p, i) => (
                  <div key={p.id} className="reveal" style={{ transitionDelay: `${i * 100}ms` }}>
                    <Link to={`/projects/${p.id}`} className="group block overflow-hidden">
                      <div className="relative overflow-hidden aspect-[16/10]">
                        <img
                          src={p.image}
                          alt={p.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 ease-elegant group-hover:scale-105"
                        />
                        {/* Gradient scrim */}
                        <div
                          className="absolute inset-0 pointer-events-none"
                          style={{ background: 'linear-gradient(to top, rgba(18,18,18,0.65) 0%, transparent 55%)' }}
                        />
                        {/* Hover amber underline */}
                        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                      </div>
                      <div className="pt-4">
                        <p className="micro-label text-amber">{p.category}</p>
                        <h3 className="font-display font-bold text-sm text-obsidian mt-1 group-hover:text-amber transition-colors">
                          {p.title}
                        </h3>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
