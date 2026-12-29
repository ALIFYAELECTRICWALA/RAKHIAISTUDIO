import { useState } from 'react';
import { ArrowDown, Film, Layers, Play, PlayCircle, Sparkles } from 'lucide-react';
import { CinematicImage } from '../components/CinematicImage';
import { HERO_MEDIA, HOME_PROJECTS, PORTFOLIO_CATEGORIES } from '../data/studioData';
import { PageRoute, PortfolioCategory, ProjectItem } from '../types';

interface HomeViewProps {
  onWatchReel: () => void;
  onOpenProject: (project: ProjectItem, list: ProjectItem[]) => void;
  onNavigate: (route: PageRoute) => void;
}

export function HomeView({ onWatchReel, onOpenProject, onNavigate }: HomeViewProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');

  const filteredProjects =
    activeCategory === 'All'
      ? HOME_PROJECTS
      : HOME_PROJECTS.filter((p) => p.category === activeCategory);

  const scrollToWork = () => {
    const el = document.getElementById('featured-work');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="w-full">
      {/* Full-Bleed Hero Section */}
      <section className="relative w-full min-h-[680px] lg:min-h-[820px] flex items-end pb-16 md:pb-24 overflow-hidden bg-slate-950">
        <div className="absolute inset-0 z-0">
          <CinematicImage
            src={HERO_MEDIA.image}
            alt={HERO_MEDIA.alt}
            fallbackTitle="MY CREATIVE WORLD"
            className="w-full h-full object-cover object-center"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-slate-950/25" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/45 to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#38BDF8] mb-5">
              Private Screening Room
            </p>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight leading-[1.08] text-white mb-6">
              Ideas Into Visual Stories
            </h1>
            <p className="text-lg md:text-xl text-slate-200 max-w-2xl leading-relaxed mb-10">
              A private screening room for cinematic AI filmmaking, luxury brand commercials, high-impact visual effects, and modern creator storytelling.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onWatchReel}
                className="inline-flex items-center gap-2.5 text-white text-xs font-semibold tracking-wider px-7 py-3.5 rounded-lg bg-[#0369A1] hover:bg-[#0EA5E9] transition-colors shadow-sm whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Watch Showreel</span>
              </button>
              <button
                type="button"
                onClick={scrollToWork}
                className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-sm border border-white/35 text-white text-xs font-semibold tracking-wider px-7 py-3.5 rounded-lg hover:bg-white/20 hover:border-white transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Work</span>
                <ArrowDown className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Portfolio Gallery Section */}
      <section className="w-full py-16 md:py-24 bg-white" id="featured-work">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] text-[#0369A1] mb-2">
                Selected Works
              </p>
              <h2 className="font-display text-3xl md:text-5xl text-slate-900 tracking-tight">
                Featured Portfolio
              </h2>
            </div>
            <p className="text-sm md:text-base text-slate-600 max-w-md leading-relaxed">
              Curated productions spanning generative cinema, commercial direction, and bespoke visual effects.
            </p>
          </div>

          {/* Interactive Category Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter featured portfolio"
            className="flex flex-wrap items-center gap-2.5 mb-12"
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
                  className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 border ${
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

          {filteredProjects.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-12 text-center space-y-3">
              <p className="font-display text-2xl text-slate-900">
                No featured reel in {activeCategory}
              </p>
              <p className="text-sm text-slate-600">
                View the complete portfolio archive to explore all studio disciplines.
              </p>
              <div className="pt-2 flex justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveCategory('All')}
                  className="px-4 py-2 text-xs font-medium border border-slate-300 rounded-lg text-slate-700 hover:border-[#0369A1]"
                >
                  Show All
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('work')}
                  className="px-4 py-2 text-xs font-semibold bg-[#0369A1] text-white rounded-lg hover:bg-[#075985]"
                >
                  Open Full Archive
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="group bg-[#F8FAFC] border border-slate-200 hover:border-[#0EA5E9]/70 rounded-xl overflow-hidden transition-all duration-300 flex flex-col shadow-sm hover:shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => onOpenProject(project, filteredProjects)}
                    className="relative aspect-video overflow-hidden bg-slate-900 text-left"
                  >
                    <CinematicImage
                      src={project.image}
                      alt={project.alt}
                      fallbackTitle={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  </button>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-5">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                        <span className="font-medium text-[#0369A1]">{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.duration}</span>
                      </div>
                      <h3 className="font-display text-2xl text-slate-900 group-hover:text-[#0369A1] transition-colors mb-2">
                        {project.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenProject(project, filteredProjects)}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[#0369A1] hover:text-[#1E3A8A] transition-colors w-fit"
                    >
                      <PlayCircle className="w-4 h-4" />
                      <span>Watch Project</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="mt-10 flex justify-end">
            <button
              type="button"
              onClick={() => onNavigate('work')}
              className="text-sm font-medium text-[#0369A1] hover:text-[#1E3A8A] underline underline-offset-4 transition-colors"
            >
              View Complete Portfolio Archive
            </button>
          </div>
        </div>
      </section>

      {/* Studio Philosophy Strip */}
      <section className="w-full py-16 md:py-24 bg-[#F8FAFC] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#0369A1] mb-3">
                Studio Philosophy
              </p>
              <h2 className="font-display text-3xl text-slate-900 mb-4 leading-tight">
                Where classical cinema meets generative precision.
              </h2>
              <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                Every frame is composed with deliberate restraint—combining traditional directorial craft, anamorphic visual language, and next-generation AI pipelines.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="p-6 rounded-xl bg-white border border-slate-200 shadow-sm">
                <Film className="w-6 h-6 text-[#0369A1] mb-4" strokeWidth={1.7} />
                <h3 className="font-sans text-base font-semibold text-slate-900 mb-2">
                  AI Direction
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  End-to-end narrative films with consistent visual worlds and bespoke grading.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-white border border-slate-200 shadow-sm">
                <Sparkles className="w-6 h-6 text-[#0369A1] mb-4" strokeWidth={1.7} />
                <h3 className="font-sans text-base font-semibold text-slate-900 mb-2">
                  Luxury Commercials
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  High-contrast product films and creator campaigns built for global brands.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-white border border-slate-200 shadow-sm">
                <Layers className="w-6 h-6 text-[#0369A1] mb-4" strokeWidth={1.7} />
                <h3 className="font-sans text-base font-semibold text-slate-900 mb-2">
                  VFX &amp; Finishing
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Photorealistic compositing, environment extensions, and theatrical sound.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Commission CTA Banner */}
      <section className="w-full py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-8 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 shadow-sm">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#0369A1] mb-2">
                Commission &amp; Collaboration
              </p>
              <h2 className="font-display text-3xl text-slate-900 mb-3 leading-tight">
                Ready to bring your next visual story to the screen?
              </h2>
              <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                Available for commercial direction, AI film production, and bespoke creative consulting.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="bg-white border border-slate-300 text-slate-900 text-xs font-semibold tracking-wide px-6 py-3.5 rounded-lg hover:bg-sky-50 hover:border-[#0EA5E9] transition-colors whitespace-nowrap"
              >
                Explore Services
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="text-white text-xs font-semibold tracking-wide px-6 py-3.5 rounded-lg bg-[#0369A1] hover:bg-[#075985] transition-colors shadow-sm whitespace-nowrap"
              >
                Start a Project
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
