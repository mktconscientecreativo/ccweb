import { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/brandData';
import { ServiceItem } from '../types';
import { SectionArtBackdrop } from './AmbientBackdrop';
import PremiumCard from './PremiumCard';
import {
  PremiumStageIcon,
  PremiumBroadcastIcon,
  PremiumBrandCraftIcon,
  PremiumCompassDesignIcon,
  PremiumPrismSparkIcon,
} from './PremiumIcons';

interface ServicesSectionProps {
  onOpenQuote: (serviceName?: string) => void;
}

export default function ServicesSection({ onOpenQuote }: ServicesSectionProps) {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(SERVICE_CATEGORIES[0].id);

  const activeCategory =
    SERVICE_CATEGORIES.find((cat) => cat.id === activeCategoryId) || SERVICE_CATEGORIES[0];

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'CalendarCheck':
        return <PremiumStageIcon className="w-4 h-4" />;
      case 'Video':
        return <PremiumBroadcastIcon className="w-4 h-4" />;
      case 'Palette':
        return <PremiumBrandCraftIcon className="w-4 h-4" />;
      case 'Compass':
        return <PremiumCompassDesignIcon className="w-4 h-4" />;
      default:
        return <PremiumPrismSparkIcon className="w-4 h-4" />;
    }
  };

  return (
    <section id="servicios" className="py-24 relative bg-transparent overflow-hidden">
      <SectionArtBackdrop variant="services" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-6 bg-[#d4af37]/65" />
            <span className="text-xs font-semibold text-[#f2cf66] tracking-[0.18em] uppercase">
              Soluciones Integrales
            </span>
            <span className="h-px w-6 bg-[#d4af37]/65" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.12] mb-5 font-display text-balance">
            Servicios diseñados para{' '}
            <span className="text-gold-gradient">hacer brillar tu marca</span>
          </h2>
          <p className="text-slate-200/90 text-base sm:text-lg leading-relaxed">
            Desde eventos corporativos y congresos multitudinarios hasta soluciones técnicas, streaming y merchandising de lujo. Todo bajo un estándar riguroso y cotización a medida.
          </p>
        </div>

        {/* 21st.dev Segmented Category Selector Bar */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-2xl bg-[#1b0e47]/80 backdrop-blur-xl border border-white/[0.1] shadow-[0_8px_28px_rgba(14,7,40,0.35)]">
            {SERVICE_CATEGORIES.map((category) => {
              const isActive = category.id === activeCategoryId;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategoryId(category.id)}
                  className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-gradient-to-r from-[#45249e] to-[#2e1775] text-white border border-[#d4af37]/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_4px_16px_rgba(124,58,237,0.28)]'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.05] border border-transparent'
                  }`}
                >
                  <span className={isActive ? 'text-[#f2cf66]' : 'text-slate-300/80'}>
                    {getCategoryIcon(category.iconName)}
                  </span>
                  <span>{category.shortName}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Category Tagline */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="text-sm sm:text-base text-slate-200/90 italic">
            {activeCategory.tagline}
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mb-14">
          {activeCategory.services.map((service: ServiceItem) => (
            <div key={service.id} className="flex">
              <PremiumCard className="w-full flex flex-col justify-between">
                <div className="flex flex-col h-full justify-between">
                  <div>
                    {/* Image Container with sleek frosted badge */}
                    <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-[#170b3d]">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1f1052] via-[#1f1052]/35 to-transparent" />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 rounded-lg text-[11px] font-semibold tracking-wide bg-[#1a0d42]/80 text-[#f2cf66] border border-white/15 backdrop-blur-md shadow-sm">
                          {service.badge}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 sm:p-7">
                      <h3 className="text-xl sm:text-2xl font-bold text-white mb-2.5 font-display tracking-tight">
                        {service.title}
                      </h3>
                      <p className="text-slate-200/85 text-sm sm:text-[15px] leading-relaxed mb-6">
                        {service.description}
                      </p>

                      {/* Bullet features */}
                      <div className="space-y-2.5 pt-4 border-t border-white/[0.08]">
                        {service.features.map((feature, idx) => (
                          <div
                            key={idx}
                            className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-200/90"
                          >
                            <span className="w-4 h-4 rounded-full bg-[#361d85] text-[#f2cf66] shrink-0 mt-0.5 border border-[#d4af37]/35 flex items-center justify-center">
                              <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                            </span>
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer CTA */}
                  <div className="p-6 pt-0">
                    <button
                      onClick={() => onOpenQuote(`${activeCategory.shortName}: ${service.title}`)}
                      className="w-full py-3 px-4 rounded-xl text-sm font-semibold text-[#f2cf66] hover:text-white bg-white/[0.04] hover:bg-[#3a208f]/70 border border-white/[0.12] hover:border-[#d4af37]/50 transition-all duration-200 flex items-center justify-center space-x-2 cursor-pointer group/cta"
                    >
                      <span>Cotizar este servicio</span>
                      <ArrowRight className="w-4 h-4 text-[#d4af37] transition-transform duration-200 group-hover/cta:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </PremiumCard>
            </div>
          ))}
        </div>

        {/* Bottom Featured Banner Notice */}
        <PremiumCard featured className="max-w-4xl mx-auto p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-center sm:text-left">
              <span className="text-[11px] font-semibold text-[#f2cf66] uppercase tracking-[0.16em] block mb-1.5">
                Presupuestos Claros y Transparentes
              </span>
              <h4 className="text-lg sm:text-xl font-bold text-white font-display tracking-tight">
                Todos los servicios se realizan con cotización a medida
              </h4>
              <p className="text-slate-200/85 text-sm mt-1">
                Adaptamos cada propuesta a tus fechas, locación, audiencia y requerimientos técnicos.
              </p>
            </div>
            <button
              onClick={() => onOpenQuote()}
              className="shrink-0 px-6 py-3.5 text-sm font-bold text-slate-950 bg-gradient-to-r from-[#FEF08A] via-[#F2CF66] to-[#D4AF37] hover:from-[#FFF7C2] hover:to-[#E5BF42] rounded-xl shadow-[0_6px_22px_rgba(212,175,55,0.28)] transition-all duration-200 cursor-pointer active:scale-[0.98] whitespace-nowrap"
            >
              Solicitar cotización
            </button>
          </div>
        </PremiumCard>
      </div>
    </section>
  );
}
