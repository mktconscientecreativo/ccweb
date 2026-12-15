import { ArrowRight } from 'lucide-react';
import { VALUE_PILLARS } from '../data/brandData';
import { SectionArtBackdrop } from './AmbientBackdrop';
import PremiumCard from './PremiumCard';
import {
  PremiumPartnershipIcon,
  PremiumPrismSparkIcon,
  PremiumOrderLayersIcon,
  PremiumBroadcastIcon,
  PremiumShieldVerifyIcon,
} from './PremiumIcons';

interface WhyChooseUsProps {
  onOpenQuote: () => void;
}

export default function WhyChooseUs({ onOpenQuote }: WhyChooseUsProps) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Users':
        return <PremiumPartnershipIcon className="w-6 h-6 text-[#f2cf66]" />;
      case 'Sparkles':
        return <PremiumPrismSparkIcon className="w-6 h-6 text-[#f2cf66]" />;
      case 'CheckCircle2':
        return <PremiumOrderLayersIcon className="w-6 h-6 text-[#f2cf66]" />;
      case 'Tv':
        return <PremiumBroadcastIcon className="w-6 h-6 text-[#f2cf66]" />;
      case 'ShieldCheck':
        return <PremiumShieldVerifyIcon className="w-6 h-6 text-[#f2cf66]" />;
      default:
        return <PremiumPrismSparkIcon className="w-6 h-6 text-[#f2cf66]" />;
    }
  };

  return (
    <section id="por-que-elegirnos" className="py-24 relative bg-transparent overflow-hidden">
      <SectionArtBackdrop variant="pillars" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-6 bg-[#d4af37]/65" />
            <span className="text-xs font-semibold text-[#f2cf66] tracking-[0.18em] uppercase">
              Nuestra Propuesta de Valor
            </span>
            <span className="h-px w-6 bg-[#d4af37]/65" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-white tracking-tight leading-[1.15] mb-6 font-display text-balance">
            No solo ejecutamos lo que solicitas:{' '}
            <span className="text-gold-gradient">somos tu socio estratégico</span>
          </h2>
          <p className="text-slate-200/90 text-base sm:text-lg leading-relaxed">
            Te acompañamos uno a uno, sugiriendo y guiando cada decisión para encontrar la solución óptima para tu evento. Convertimos ideas complejas en producciones estructuradas, visualmente impactantes y sin improvisaciones.
          </p>
        </div>

        {/* Pillars Grid with 21st.dev Spotlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {VALUE_PILLARS.map((pillar, index) => (
            <div
              key={pillar.id}
              className={`flex ${index === 0 ? 'md:col-span-2 lg:col-span-1' : ''}`}
            >
              <PremiumCard className="p-8 w-full">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-b from-[#45249e]/90 to-[#261361]/95 border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_6px_18px_rgba(12,6,36,0.4)] flex items-center justify-center group-hover:scale-105 group-hover:border-[#f2cf66]/45 transition-all duration-200">
                    {getIcon(pillar.icon)}
                  </div>
                  <span className="text-xs font-semibold tabular-nums tracking-widest text-white/30 group-hover:text-[#f2cf66]/75 transition-colors">
                    0{index + 1}
                  </span>
                </div>

                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#f2cf66]/90 block mb-2">
                  {pillar.subtitle}
                </span>
                <h3 className="text-xl font-bold text-white mb-3 font-display tracking-tight">
                  {pillar.title}
                </h3>
                <p className="text-slate-200/85 text-sm leading-relaxed">
                  {pillar.description}
                </p>
              </PremiumCard>
            </div>
          ))}

          {/* Featured Spotlight Box: Clientes y Alianza */}
          <PremiumCard featured className="p-8">
            <div className="h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#f2cf66]">
                    Enfoque Corporativo
                  </span>
                  <span className="h-px flex-1 ml-4 bg-gradient-to-r from-[#d4af37]/40 to-transparent" />
                </div>
                <h3 className="text-xl sm:text-[1.35rem] font-bold text-white mb-3 font-display tracking-tight">
                  Para marcas que valoran la excelencia
                </h3>
                <p className="text-slate-200/90 text-sm leading-relaxed mb-8">
                  Diseñado para empresas y organizaciones que prefieren delegar la producción en un equipo que lidere con orden, respeto y compromiso absoluto.
                </p>
              </div>
              <button
                onClick={onOpenQuote}
                className="inline-flex items-center space-x-2 text-sm font-semibold text-[#f2cf66] hover:text-[#fff3b0] group/btn cursor-pointer pt-4 border-t border-white/[0.1]"
              >
                <span>Conversar sobre tu próximo proyecto</span>
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </PremiumCard>
        </div>
      </div>
    </section>
  );
}
