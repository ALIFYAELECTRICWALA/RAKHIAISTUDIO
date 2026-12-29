import { useState } from 'react';
import { Info, PlayCircle } from 'lucide-react';
import { CinematicImage } from '../components/CinematicImage';
import { ARCHIVE_PROJECTS, PORTFOLIO_CATEGORIES } from '../data/studioData';
import { PortfolioCategory, ProjectItem } from '../types';

interface PortfolioViewProps {
  onOpenProject: (project: ProjectItem, list: ProjectItem[]) => void;
}

export function PortfolioView({ onOpenProject }: PortfolioViewProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');

  const filteredProjects =
    activeCategory === 'All'
      ? ARCHIVE_PROJECTS
      : ARCHIVE_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="w-full ambient-azure-glow">
      <div className="w-full max-w-7xl mx-auto px-5 md:px-10 py-14 md:py-20">
        {/* Header & Intro */}
        <section className="mb-12 md:mb-16 max-w-4xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#0369A1] mb-3">
            Ideas Into Visual Stories
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight leading-[1.08] text-slate-900 mb-5">
            Visual Portfolio
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl leading-relaxed mb-7">
            A private screening room for cinematic AI filmmaking, luxury brand commercials, high-impact visual effects, and modern creator storytelling.
          </p>

          <div className="inline-flex items-start gap-2.5 bg-[#F8FAFC] border border-slate-200 rounded-lg px-4 py-3 text-xs text-slate-600 max-w-2xl">
            <Info className="w-4 h-4 text-[#0369A1] shrink-0 mt-0.5" />
            <span>
              Illustrative Portfolio — Sample AI-generated concepts shown as placeholders, ready to be replaced with original client work.
            </span>
          </div>
        </section>

        {/* Interactive Category Filter Bar */}
        <section className="mb-10 flex flex-col gap-4">
          <div
            aria-label="Portfolio categories"
            role="tablist"
            className="flex flex-wrap items-center gap-2.5"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#0369A1] border-[#0369A1] text-white shadow-sm'
                      : 'bg-[#F8FAFC] border-slate-200 text-slate-600 hover:border-[#0EA5E9] hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-slate-500 tabular-nums">
            Showing {filteredProjects.length} of {ARCHIVE_PROJECTS.length} projects
          </p>
        </section>

        {/* 16:9 Visual Portfolio Grid */}
        <section aria-label="Portfolio projects">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group bg-white border border-slate-200 hover:border-[#0EA5E9] shadow-sm hover:shadow-md rounded-xl overflow-hidden flex flex-col transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => onOpenProject(project, filteredProjects)}
                  className="relative aspect-video w-full overflow-hidden bg-slate-900 text-left"
                >
                  <CinematicImage
                    src={project.image}
                    alt={project.alt}
                    fallbackTitle={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                </button>

                <div className="p-5 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2">
                      <span className="font-semibold text-[#0369A1]">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>Sample Concept</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{project.duration}</span>
                    </div>
                    <h2 className="font-display text-2xl text-slate-900 group-hover:text-[#0369A1] transition-colors mb-2">
                      {project.title}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <span className="text-xs text-slate-500">{project.format}</span>
                    <button
                      type="button"
                      onClick={() => onOpenProject(project, filteredProjects)}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900 border border-[#0EA5E9]/50 hover:bg-sky-50 hover:border-[#0369A1] px-4 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <PlayCircle className="w-4 h-4 text-[#0369A1]" />
                      <span>Watch Project</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
