import { useState } from 'react';
import { Maximize2, X, ArrowRight, Check } from 'lucide-react';
import { SHOWCASE_PROJECTS } from '../data/brandData';
import { ProjectShowcase } from '../types';
import { SectionArtBackdrop } from './AmbientBackdrop';
import PremiumCard from './PremiumCard';

interface ProductionShowcaseProps {
  onOpenQuote: (serviceName?: string) => void;
}

export default function ProductionShowcase({ onOpenQuote }: ProductionShowcaseProps) {
  const [filter, setFilter] = useState<string>('todos');
  const [selectedProject, setSelectedProject] = useState<ProjectShowcase | null>(null);

  const filterOptions = [
    { id: 'todos', label: 'Todos los Formatos' },
    { id: 'eventos', label: 'Conferencias & Eventos' },
    { id: 'audiovisual', label: 'Audiovisual & Streaming' },
    { id: 'stands', label: 'Ferias & Stands' },
    { id: 'experiencias', label: 'Experiencias de Marca' },
  ];

  const filteredProjects =
    filter === 'todos'
      ? SHOWCASE_PROJECTS
      : SHOWCASE_PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="proyectos" className="py-24 relative bg-transparent overflow-hidden">
      <SectionArtBackdrop variant="showcase" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-6 bg-[#d4af37]/65" />
            <span className="text-xs font-semibold text-[#f2cf66] tracking-[0.18em] uppercase">
              Capacidades & Formatos
            </span>
            <span className="h-px w-6 bg-[#d4af37]/65" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.12] mb-5 font-display text-balance">
            Tipos de proyectos que{' '}
            <span className="text-gold-gradient">podemos desarrollar</span>
          </h2>
          <p className="text-slate-200/90 text-base sm:text-lg leading-relaxed">
            Conoce los formatos y modalidades de eventos corporativos, coberturas audiovisuales, stands y experiencias de marca que diseñamos y producimos a medida de tus objetivos.
          </p>
        </div>

        {/* 21st.dev Segmented Filter Controls */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-2xl bg-[#1b0e47]/80 backdrop-blur-xl border border-white/[0.1] shadow-[0_8px_28px_rgba(14,7,40,0.35)]">
            {filterOptions.map((opt) => {
              const isActive = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => setFilter(opt.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-gradient-to-r from-[#FEF08A] via-[#F2CF66] to-[#D4AF37] text-slate-950 shadow-[0_4px_14px_rgba(212,175,55,0.32)]'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredProjects.map((project) => (
            <div key={project.id} className="flex">
              <PremiumCard
                onClick={() => setSelectedProject(project)}
                className="w-full cursor-pointer flex flex-col justify-between"
              >
                <div className="flex flex-col h-full justify-between">
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#170b3d]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-88 group-hover:opacity-100"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1e0f4c] via-[#1e0f4c]/35 to-transparent" />

                    {/* Frosted Category Tag */}
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#1a0d42]/80 text-[#f2cf66] border border-white/15 backdrop-blur-md">
                        {project.categoryLabel}
                      </span>
                    </div>

                    {/* Hover zoom icon */}
                    <div className="absolute bottom-3 right-3 p-2 rounded-lg bg-[#1a0d42]/75 border border-white/15 text-white backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#f2cf66] transition-colors font-display line-clamp-1 tracking-tight">
                        {project.title}
                      </h3>
                      <p className="text-slate-200/85 text-xs sm:text-sm line-clamp-2 leading-relaxed mb-4">
                        {project.description}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between text-xs text-slate-300">
                      <span className="truncate pr-2 font-medium text-[#f2cf66]/90">
                        {project.specs}
                      </span>
                      <span className="text-white/90 font-semibold group-hover:translate-x-0.5 transition-transform flex items-center shrink-0">
                        Ver formato <ArrowRight className="w-3.5 h-3.5 ml-1 text-[#d4af37]" />
                      </span>
                    </div>
                  </div>
                </div>
              </PremiumCard>
            </div>
          ))}
        </div>

        {/* Project Modal */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#10072e]/85 backdrop-blur-md animate-in fade-in duration-200">
            <div className="relative max-w-3xl w-full rounded-2xl bg-[#1f104f]/95 backdrop-blur-xl border border-white/[0.16] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
              {/* Top specular hairline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FEF08A]/60 to-transparent z-20"
              />

              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-20 p-2 rounded-lg bg-[#150a38]/80 text-slate-200 hover:text-white border border-white/15 backdrop-blur-md hover:bg-[#1f104f] cursor-pointer"
                aria-label="Cerrar modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="overflow-y-auto">
                {/* Hero Image */}
                <div className="relative h-64 sm:h-80 w-full bg-[#170b3d]">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1f104f] via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-6">
                    <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-[#1a0d42]/85 text-[#f2cf66] border border-white/15 backdrop-blur-md">
                      {selectedProject.categoryLabel}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3 font-display tracking-tight">
                    {selectedProject.title}
                  </h3>
                  <p className="text-slate-200/90 text-sm sm:text-base leading-relaxed mb-6">
                    {selectedProject.description}
                  </p>

                  <div className="p-4 rounded-xl bg-white/[0.04] border border-white/[0.1] mb-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#f2cf66] mb-1">
                      Ficha del Formato & Alcance
                    </p>
                    <p className="text-sm font-semibold text-white">
                      {selectedProject.specs}
                    </p>
                  </div>

                  <div className="mb-8">
                    <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-300 mb-3">
                      Servicios y Capacidades Incluidas
                    </h4>
                    <div className="space-y-2.5">
                      {selectedProject.highlights.map((hl, idx) => (
                        <div key={idx} className="flex items-start space-x-2.5 text-sm text-slate-200">
                          <span className="w-4 h-4 rounded-full bg-[#361d85] text-[#f2cf66] shrink-0 mt-0.5 border border-[#d4af37]/35 flex items-center justify-center">
                            <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                          </span>
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-white/[0.1]">
                    <button
                      onClick={() => {
                        const title = selectedProject.title;
                        setSelectedProject(null);
                        onOpenQuote(`Cotización para: ${title}`);
                      }}
                      className="w-full sm:w-auto px-6 py-3 text-sm font-bold text-slate-950 bg-gradient-to-r from-[#FEF08A] via-[#F2CF66] to-[#D4AF37] rounded-xl shadow-lg flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      <span>Cotizar este formato de proyecto</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setSelectedProject(null)}
                      className="w-full sm:w-auto px-5 py-3 text-sm font-semibold text-slate-200 hover:text-white bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.12] rounded-xl cursor-pointer"
                    >
                      Cerrar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
