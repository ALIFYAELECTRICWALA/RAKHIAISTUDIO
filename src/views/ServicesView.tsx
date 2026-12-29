import { ArrowUpRight, Clapperboard, FileText, Palette, Video } from 'lucide-react';
import { CinematicImage } from '../components/CinematicImage';
import { PROCESS_STEPS, STUDIO_SERVICES } from '../data/studioData';
import { ServiceItem } from '../types';

interface ServicesViewProps {
  onWatchService: (service: ServiceItem) => void;
  onBookService: (service: ServiceItem) => void;
}

const PROCESS_ICONS = {
  edit: FileText,
  camera: Video,
  palette: Palette,
  clapper: Clapperboard,
};

export function ServicesView({ onWatchService, onBookService }: ServicesViewProps) {
  return (
    <div className="w-full">
      {/* Editorial Intro */}
      <section className="w-full max-w-7xl mx-auto px-5 md:px-10 pt-14 md:pt-20 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0369A1] mb-3">
              Studio Services
            </p>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight leading-[1.08] text-slate-900">
              Crafted for Brands, Creators &amp; Filmmakers
            </h1>
          </div>
          <div className="lg:col-span-4 lg:pb-1">
            <p className="text-sm md:text-base text-slate-600 leading-relaxed">
              End-to-end cinematic production uniting classical directing, generative AI pipelines, and bespoke post-production for luxury campaigns and episodic storytelling.
            </p>
          </div>
        </div>
      </section>

      {/* Asymmetric Bento Grid of 7 Studio Disciplines */}
      <section className="w-full max-w-7xl mx-auto px-5 md:px-10 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-stretch">
          {STUDIO_SERVICES.map((service) => (
            <article
              key={service.id}
              className={`${service.colSpanClass} group bg-white rounded-xl border border-slate-200 hover:border-[#0EA5E9] shadow-sm hover:shadow-md overflow-hidden transition-all duration-300 flex flex-col`}
            >
              <button
                type="button"
                onClick={() => onWatchService(service)}
                className="relative aspect-video w-full overflow-hidden bg-slate-900 text-left"
              >
                <CinematicImage
                  src={service.image}
                  alt={service.alt}
                  fallbackTitle={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />
              </button>

              <div className="p-6 md:p-7 flex-1 flex flex-col justify-between gap-6">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#0369A1] mb-2">
                    {service.kicker}
                  </p>
                  <h2 className="font-display text-2xl md:text-[26px] leading-snug text-slate-900 group-hover:text-[#0369A1] transition-colors mb-3">
                    {service.title}
                  </h2>
                  <p className="text-sm md:text-[15px] text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
                  <span className="text-xs text-slate-500">{service.deliverables}</span>
                  {service.actionType === 'watch' ? (
                    <button
                      type="button"
                      onClick={() => onWatchService(service)}
                      className="inline-flex items-center gap-1.5 border border-[#0369A1]/35 text-[#0369A1] hover:bg-sky-50 hover:border-[#0369A1] text-xs font-semibold px-4 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Watch Project</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onBookService(service)}
                      className="bg-[#0369A1] hover:bg-[#075985] text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors shadow-sm whitespace-nowrap shrink-0"
                    >
                      Book Service
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4-Step Production Process */}
      <section className="w-full bg-[#F8FAFC] py-16 md:py-24 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="mb-12">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0369A1] mb-2">
              The Workflow
            </p>
            <h2 className="font-display text-3xl md:text-5xl text-slate-900 tracking-tight">
              Production Process
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step) => {
              const Icon = PROCESS_ICONS[step.icon];
              return (
                <div
                  key={step.number}
                  className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6 shadow-sm hover:border-[#0EA5E9] transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-3xl text-[#0369A1] tabular-nums">
                      {step.number}
                    </span>
                    <Icon className="w-5 h-5 text-[#0369A1]/75" strokeWidth={1.6} />
                  </div>
                  <div>
                    <h3 className="font-sans text-lg font-semibold text-slate-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
