import { useState } from 'react';
import { 
  CalendarCheck, 
  Video, 
  Palette, 
  Compass, 
  Check, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/brandData';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onOpenQuote: (serviceName?: string) => void;
}

export default function ServicesSection({ onOpenQuote }: ServicesSectionProps) {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(SERVICE_CATEGORIES[0].id);

  const activeCategory = SERVICE_CATEGORIES.find((cat) => cat.id === activeCategoryId) || SERVICE_CATEGORIES[0];

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'CalendarCheck':
        return <CalendarCheck className="w-5 h-5" />;
      case 'Video':
        return <Video className="w-5 h-5" />;
      case 'Palette':
        return <Palette className="w-5 h-5" />;
      case 'Compass':
        return <Compass className="w-5 h-5" />;
      default:
        return <Sparkles className="w-5 h-5" />;
    }
  };

  return (
    <section id="servicios" className="py-24 relative bg-[#06020c]">
      {/* Ambient background glow */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-[#7c3aed]/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#180d2e] border border-[#361863] mb-4">
            <span className="text-xs font-semibold text-[#f2cf66] tracking-wider uppercase">
              Soluciones Integrales
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-5 font-display">
            Servicios diseñados para{' '}
            <span className="text-gold-gradient">hacer brillar tu marca</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Desde eventos corporativos y congresos multitudinarios hasta soluciones técnicas, streaming y merchandising de lujo. Todo bajo un estándar riguroso y cotización a medida.
          </p>
        </div>

        {/* Category Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {SERVICE_CATEGORIES.map((category) => {
            const isActive = category.id === activeCategoryId;
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategoryId(category.id)}
                className={`flex items-center space-x-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-[#2a134e] to-[#1c0c36] text-white border border-[#d4af37]/70 shadow-[0_0_20px_rgba(124,58,237,0.25)]'
                    : 'bg-[#100620]/80 text-slate-400 hover:text-white hover:bg-[#190933] border border-[#230f42]'
                }`}
              >
                <span className={isActive ? 'text-[#f2cf66]' : 'text-slate-400'}>
                  {getCategoryIcon(category.iconName)}
                </span>
                <span>{category.shortName}</span>
              </button>
            );
          })}
        </div>

        {/* Active Category Header description */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="text-sm sm:text-base text-[#e2d9f3] italic bg-[#150a2b]/60 border border-[#31165a] rounded-xl py-2.5 px-4 inline-block">
            {activeCategory.tagline}
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
          {activeCategory.services.map((service: ServiceItem) => (
            <div
              key={service.id}
              className="rounded-2xl overflow-hidden bg-[#110722] border border-[#261047] hover:border-[#4d228c] transition-all duration-300 flex flex-col justify-between group shadow-xl hover:shadow-[0_15px_30px_rgba(0,0,0,0.5)]"
            >
              <div>
                {/* Image Container with tag */}
                <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-black">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#110722] via-[#110722]/30 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#1a0c33]/90 text-[#f2cf66] border border-[#d4af37]/40 backdrop-blur-md">
                      {service.badge}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-7">
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 font-display">
                    {service.title}
                  </h3>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Bullet features */}
                  <div className="space-y-2.5 mb-6 pt-4 border-t border-[#230f40]">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-300">
                        <span className="p-0.5 rounded-full bg-[#241047] text-[#f2cf66] shrink-0 mt-0.5 border border-[#431f7d]">
                          <Check className="w-3.5 h-3.5" />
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
                  className="w-full py-3 px-4 rounded-xl text-sm font-semibold text-[#f2cf66] hover:text-white bg-[#1a0c33] hover:bg-[#26124a] border border-[#3b1c6e] hover:border-[#6931b8] transition-all duration-200 flex items-center justify-center space-x-2 group-hover:border-[#d4af37]/50"
                >
                  <span>Cotizar este servicio</span>
                  <ArrowRight className="w-4 h-4 text-[#d4af37]" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner Notice */}
        <div className="max-w-4xl mx-auto rounded-2xl bg-gradient-to-r from-[#170a30] via-[#210f44] to-[#170a30] border border-[#3b1c6e] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="text-center sm:text-left">
            <span className="text-xs font-semibold text-[#f2cf66] uppercase tracking-wider block mb-1">
              Presupuestos Claros y Transparentes
            </span>
            <h4 className="text-lg sm:text-xl font-bold text-white font-display">
              Todos los servicios se realizan con cotización a medida
            </h4>
            <p className="text-slate-300 text-sm mt-1">
              Adaptamos cada propuesta a tus fechas, locación, audiencia y requerimientos técnicos.
            </p>
          </div>
          <button
            onClick={() => onOpenQuote()}
            className="shrink-0 px-6 py-3.5 text-sm font-bold text-slate-950 bg-gradient-to-r from-[#FDE68A] via-[#D4AF37] to-[#C29D29] hover:from-[#FFF0A8] hover:to-[#E5BF42] rounded-full shadow-lg transition-all duration-200 cursor-pointer active:scale-95"
          >
            Solicitar cotización
          </button>
        </div>
      </div>
    </section>
  );
}
