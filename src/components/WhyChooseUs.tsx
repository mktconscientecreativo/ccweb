import { Users, Sparkles, CheckCircle2, Tv, ShieldCheck, ArrowRight } from 'lucide-react';
import { VALUE_PILLARS } from '../data/brandData';

interface WhyChooseUsProps {
  onOpenQuote: () => void;
}

export default function WhyChooseUs({ onOpenQuote }: WhyChooseUsProps) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Users':
        return <Users className="w-6 h-6 text-[#f2cf66]" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-[#f2cf66]" />;
      case 'CheckCircle2':
        return <CheckCircle2 className="w-6 h-6 text-[#f2cf66]" />;
      case 'Tv':
        return <Tv className="w-6 h-6 text-[#f2cf66]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-[#f2cf66]" />;
      default:
        return <Sparkles className="w-6 h-6 text-[#f2cf66]" />;
    }
  };

  return (
    <section id="por-que-elegirnos" className="py-24 relative bg-[#090314] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-[450px] h-[450px] bg-[#7c3aed]/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#1e0e38] border border-[#3b1c6e] mb-4">
            <span className="text-xs font-semibold text-[#f2cf66] tracking-wider uppercase">
              Nuestra Propuesta de Valor
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-6 font-display">
            No solo ejecutamos lo que solicitas:{' '}
            <span className="text-gold-gradient">somos tu socio estratégico</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Te acompañamos uno a uno, sugiriendo y guiando cada decisión para encontrar la solución óptima para tu evento. Convertimos ideas complejas en producciones estructuradas, visualmente impactantes y sin improvisaciones.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {VALUE_PILLARS.map((pillar, index) => (
            <div
              key={pillar.id}
              className={`p-8 rounded-2xl bg-gradient-to-b from-[#160a2c] to-[#0e051d] border border-[#2b1452] hover:border-[#5a2a9e] transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.3)] group ${
                index === 0 ? 'md:col-span-2 lg:col-span-1 border-[#492285]' : ''
              }`}
            >
              <div className="w-12 h-12 rounded-xl bg-[#241047] border border-[#431f7d] flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-200">
                {getIcon(pillar.icon)}
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#d4af37] block mb-2">
                {pillar.subtitle}
              </span>
              <h3 className="text-xl font-bold text-white mb-3 font-display">
                {pillar.title}
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}

          {/* Special Focus Box: Clientes y Alianza */}
          <div className="p-8 rounded-2xl bg-gradient-to-br from-[#241147] via-[#1a0c33] to-[#0f0621] border border-[#d4af37]/40 shadow-[0_10px_35px_rgba(124,58,237,0.15)] flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center space-x-2 px-2.5 py-1 rounded-md bg-[#d4af37]/15 border border-[#d4af37]/30 text-xs font-semibold text-[#f2cf66] mb-4">
                <span>Enfoque Corporativo</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3 font-display">
                Para marcas que valoran la excelencia
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                Diseñado para empresas y organizaciones que prefieren delegar la producción en un equipo que lidere con orden, respeto y compromiso absoluto.
              </p>
            </div>
            <button
              onClick={onOpenQuote}
              className="inline-flex items-center space-x-2 text-sm font-semibold text-[#f2cf66] hover:text-[#fff0a8] group"
            >
              <span>Conversar sobre tu próximo proyecto</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
