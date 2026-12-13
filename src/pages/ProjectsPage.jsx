import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import { PROJECTS, PROJECT_CATEGORIES } from '../data/config';
import { PAGE_IMAGES } from '../data/images';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedCategory = searchParams.get('category');
  const activeCategory = PROJECT_CATEGORIES.includes(requestedCategory)
    ? requestedCategory
    : 'All';

  useScrollReveal(activeCategory);

  const filtered = activeCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <>
      <PageHero
        title="Our Projects"
        subtitle="A portfolio of spaces designed, crafted and delivered — each one a reflection of a unique client brief."
        breadcrumb={[{ label: 'Home', path: '/' }, { label: 'Projects' }]}
        image={PAGE_IMAGES.projectsHero}
        bottomFade="alabaster"
      />

      <section className="section-pad bg-alabaster">
        <div className="container-site">
          {/* Filter bar */}
          <div className="reveal flex flex-wrap gap-2 mb-12" role="group" aria-label="Filter projects by category">
            {PROJECT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={activeCategory === cat}
                onClick={() => setSearchParams(cat === 'All' ? {} : { category: cat })}
                className={`px-5 py-2.5 min-h-[44px] text-[11px] font-semibold tracking-micro uppercase transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber
                  ${activeCategory === cat
                    ? 'bg-obsidian text-white'
                    : 'border border-obsidian/20 text-obsidian hover:border-obsidian'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => (
              <div key={p.id} className="reveal" style={{ transitionDelay: `${i * 70}ms` }}>
                <ProjectCard project={p} />
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-stone py-20 text-sm">No projects in this category yet.</p>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-20">
        <div className="container-site text-center reveal">
          <SectionHeading label="Your Project" title="Let Us Design Your Space" align="center" />
          <p className="text-stone max-w-md mx-auto mt-4 mb-8 text-sm leading-relaxed">
            Every project in our portfolio started with a conversation. Yours can too.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/site-visit" className="btn-primary">
              Book a Free Site Visit <ArrowRight size={14} />
            </Link>
            <Link to="/contact" className="btn-ghost-dark">Start a Conversation</Link>
          </div>
        </div>
      </section>
    </>
  );
}
