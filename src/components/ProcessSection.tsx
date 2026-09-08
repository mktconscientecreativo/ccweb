import { WORKFLOW_STEPS } from '../data/brandData';

export default function ProcessSection() {
  return (
    <section id="proceso" className="py-24 relative bg-[#06020c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#180d2e] border border-[#361863] mb-4">
            <span className="text-xs font-semibold text-[#f2cf66] tracking-wider uppercase">
              Metodología de Trabajo
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-5 font-display">
            Acompañamiento paso a paso,{' '}
            <span className="text-gold-gradient">sin cabos sueltos</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Un proceso estructurado para brindarte tranquilidad absoluta en cada etapa de tu producción.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 lg:gap-6 relative">
          {WORKFLOW_STEPS.map((stepItem, index) => (
            <div
              key={stepItem.step}
              className="relative p-6 rounded-2xl bg-[#0f071e] border border-[#261047] hover:border-[#4d208c] transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-3xl font-black text-[#f2cf66]/30 group-hover:text-[#f2cf66] transition-colors font-display">
                    {stepItem.step}
                  </span>
                  <div className="w-2 h-2 rounded-full bg-[#7c3aed] group-hover:bg-[#d4af37] transition-colors" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2.5 font-display">
                  {stepItem.title}
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  {stepItem.description}
                </p>
              </div>

              {index < WORKFLOW_STEPS.length - 1 && (
                <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-[#492285]">
                  →
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
