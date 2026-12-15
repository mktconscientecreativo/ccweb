import { ArrowRight } from 'lucide-react';
import { WORKFLOW_STEPS } from '../data/brandData';
import { SectionArtBackdrop } from './AmbientBackdrop';
import PremiumCard from './PremiumCard';

export default function ProcessSection() {
  return (
    <section id="proceso" className="py-24 relative bg-transparent overflow-hidden">
      <SectionArtBackdrop variant="process" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-6 bg-[#d4af37]/65" />
            <span className="text-xs font-semibold text-[#f2cf66] tracking-[0.18em] uppercase">
              Metodología de Trabajo
            </span>
            <span className="h-px w-6 bg-[#d4af37]/65" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-white tracking-tight leading-[1.15] mb-5 font-display text-balance">
            Acompañamiento paso a paso,{' '}
            <span className="text-gold-gradient">sin cabos sueltos</span>
          </h2>
          <p className="text-slate-200/90 text-base sm:text-lg leading-relaxed">
            Un proceso estructurado para brindarte tranquilidad absoluta en cada etapa de tu producción.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 lg:gap-5 relative">
          {WORKFLOW_STEPS.map((stepItem, index) => (
            <div key={stepItem.step} className="relative flex">
              <PremiumCard className="p-6 w-full flex flex-col justify-between">
                <div className="h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-3xl font-extrabold tabular-nums text-[#f2cf66]/45 group-hover:text-[#f2cf66] transition-colors font-display tracking-tight">
                        {stepItem.step}
                      </span>
                      <span className="h-px w-8 bg-gradient-to-r from-white/15 to-transparent group-hover:from-[#d4af37]/60 transition-colors" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2.5 font-display tracking-tight">
                      {stepItem.title}
                    </h3>
                    <p className="text-slate-200/80 text-xs sm:text-sm leading-relaxed">
                      {stepItem.description}
                    </p>
                  </div>
                </div>
              </PremiumCard>

              {index < WORKFLOW_STEPS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden md:flex items-center justify-center absolute -right-3.5 top-1/2 -translate-y-1/2 z-20 w-5 h-5 rounded-full bg-[#241259] border border-white/15 text-[#f2cf66]/80 shadow-md"
                >
                  <ArrowRight className="w-3 h-3" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
