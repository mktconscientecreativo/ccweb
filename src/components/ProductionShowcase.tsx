import { useState } from 'react';
import { Sparkles, Maximize2, X, ArrowRight, Check } from 'lucide-react';
import { SHOWCASE_PROJECTS } from '../data/brandData';
import { ProjectShowcase } from '../types';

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

  const filteredProjects = filter === 'todos' 
    ? SHOWCASE_PROJECTS 
    : SHOWCASE_PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="proyectos" className="py-24 relative bg-[#090314] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#7c3aed]/10 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#180d2e] border border-[#361863] mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#f2cf66]" />
            <span className="text-xs font-semibold text-[#f2cf66] tracking-wider uppercase">
              Capacidades & Formatos
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-5 font-display">
            Tipos de proyectos que{' '}
            <span className="text-gold-gradient">podemos desarrollar</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Conoce los formatos y modalidades de eventos corporativos, coberturas audiovisuales, stands y experiencias de marca que diseñamos y producimos a medida de tus objetivos.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterOptions.map((opt) => {
            const isActive = filter === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => setFilter(opt.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#d4af37] text-slate-950 shadow-[0_0_15px_rgba(212,175,55,0.4)]'
                    : 'bg-[#140826] text-slate-300 hover:text-white hover:bg-[#1f0d3b] border border-[#2b124f]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group relative rounded-2xl overflow-hidden bg-[#110722] border border-[#261047] hover:border-[#532499] transition-all duration-300 cursor-pointer shadow-lg hover:shadow-[0_15px_30px_rgba(124,58,237,0.2)] flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-black">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-85 group-hover:opacity-100"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#110722] via-[#110722]/40 to-transparent" />
                
                {/* Category badge */}
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-[#0e051d]/90 text-[#f2cf66] border border-[#d4af37]/30 backdrop-blur-sm">
                    {project.categoryLabel}
                  </span>
                </div>

                {/* Hover zoom icon */}
                <div className="absolute bottom-3 right-3 p-2 rounded-full bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>

              <div className="p-5">
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#f2cf66] transition-colors font-display line-clamp-1">
                  {project.title}
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm line-clamp-2 leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="pt-3 border-t border-[#230f40] flex items-center justify-between text-xs text-slate-400">
                  <span className="truncate pr-2 font-medium text-[#d4af37]">{project.specs}</span>
                  <span className="text-slate-300 font-semibold group-hover:translate-x-1 transition-transform flex items-center">
                    Ver formato <ArrowRight className="w-3 h-3 ml-1" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Project Modal */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
            <div className="relative max-w-3xl w-full rounded-2xl bg-[#110722] border border-[#3b1c6e] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/70 text-slate-300 hover:text-white border border-purple-900/50 hover:bg-black"
                aria-label="Cerrar modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="overflow-y-auto">
                {/* Hero Image */}
                <div className="relative h-64 sm:h-80 w-full bg-black">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#110722] via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-6">
                    <span className="px-3 py-1 rounded-md text-xs font-semibold bg-[#1a0c33]/90 text-[#f2cf66] border border-[#d4af37]/40">
                      {selectedProject.categoryLabel}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3 font-display">
                    {selectedProject.title}
                  </h3>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                    {selectedProject.description}
                  </p>

                  <div className="p-4 rounded-xl bg-[#180c30] border border-[#2e1554] mb-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#d4af37] mb-1">
                      Ficha del Formato & Alcance
                    </p>
                    <p className="text-sm font-semibold text-white">
                      {selectedProject.specs}
                    </p>
                  </div>

                  <div className="mb-8">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3">
                      Servicios y Capacidades Incluidas
                    </h4>
                    <div className="space-y-2">
                      {selectedProject.highlights.map((hl, idx) => (
                        <div key={idx} className="flex items-start space-x-2 text-sm text-slate-300">
                          <span className="p-0.5 rounded-full bg-[#241047] text-[#f2cf66] shrink-0 mt-0.5">
                            <Check className="w-3.5 h-3.5" />
                          </span>
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-[#230f40]">
                    <button
                      onClick={() => {
                        const title = selectedProject.title;
                        setSelectedProject(null);
                        onOpenQuote(`Cotización para: ${title}`);
                      }}
                      className="w-full sm:w-auto px-6 py-3 text-sm font-bold text-slate-950 bg-gradient-to-r from-[#FDE68A] via-[#D4AF37] to-[#C29D29] rounded-xl shadow-lg flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      <span>Cotizar este formato de proyecto</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setSelectedProject(null)}
                      className="w-full sm:w-auto px-5 py-3 text-sm font-semibold text-slate-300 hover:text-white bg-[#1a0c33] border border-[#3b1c6e] rounded-xl"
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
