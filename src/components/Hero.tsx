import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_INFO } from '../data/brandData';
import { HeroArtBackdrop } from './AmbientBackdrop';
import {
  WhatsAppBrandIcon,
  PremiumStageIcon,
  PremiumBroadcastIcon,
  PremiumPartnershipIcon,
  PremiumBlueprintIcon,
} from './PremiumIcons';

interface HeroProps {
  onOpenQuote: () => void;
}

export default function Hero({ onOpenQuote }: HeroProps) {
  const highlights = [
    {
      label: 'Cobertura',
      title: 'Producción Integral',
      icon: <PremiumStageIcon className="w-5 h-5 text-[#f2cf66]" />,
    },
    {
      label: 'Tecnología',
      title: 'Audiovisual & Streaming',
      icon: <PremiumBroadcastIcon className="w-5 h-5 text-[#f2cf66]" />,
    },
    {
      label: 'Metodología',
      title: 'Acompañamiento 1 a 1',
      icon: <PremiumPartnershipIcon className="w-5 h-5 text-[#f2cf66]" />,
    },
    {
      label: 'Atención',
      title: 'Cotización a Medida',
      icon: <PremiumBlueprintIcon className="w-5 h-5 text-[#f2cf66]" />,
    },
  ];

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden bg-transparent">
      {/* Artistic Reference-Inspired Background Composition */}
      <HeroArtBackdrop />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Refined Editorial Eyebrow Kicker */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center justify-center gap-3 mb-7"
        >
          <span className="hidden sm:block h-px w-8 bg-gradient-to-r from-transparent to-[#d4af37]/75" />
          <span className="text-xs sm:text-[13px] font-semibold tracking-[0.16em] text-[#f2cf66] uppercase">
            Agencia Integral de Eventos Corporativos & Experiencias de Marca
          </span>
          <span className="hidden sm:block h-px w-8 bg-gradient-to-l from-transparent to-[#d4af37]/75" />
        </motion.div>

        {/* Main H1 Title — Dominant Focal Hierarchy */}
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="text-4xl sm:text-5xl lg:text-[3.65rem] font-extrabold text-white tracking-tight leading-[1.1] max-w-5xl mx-auto mb-6 font-display text-balance"
        >
          Convertimos tus proyectos en experiencias de{' '}
          <span className="text-gold-gradient inline-block">alto nivel</span> con creatividad, orden y precisión técnica.
        </motion.h1>

        {/* Subtitle / Value Summary */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16 }}
          className="text-base sm:text-lg md:text-[1.15rem] text-slate-200/90 max-w-3xl mx-auto font-normal leading-relaxed mb-10"
        >
          Integramos producción integral, logística, soluciones técnicas y audiovisuales, streaming, publicidad gráfica y merchandising. Te acompañamos <strong className="text-white font-semibold">uno a uno como socio estratégico</strong> desde la concepción hasta el último aplauso.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 mb-14"
        >
          <button
            onClick={onOpenQuote}
            className="group w-full sm:w-auto px-8 py-4 text-base font-bold text-slate-950 bg-gradient-to-r from-[#FEF08A] via-[#F2CF66] to-[#D4AF37] hover:from-[#FFF7C2] hover:to-[#E5BF42] rounded-xl shadow-[0_8px_30px_rgba(212,175,55,0.28)] hover:shadow-[0_12px_36px_rgba(212,175,55,0.45)] transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center space-x-2.5 cursor-pointer"
          >
            <span>Solicitar cotización</span>
            <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>

          <a
            href={BRAND_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-7 py-4 text-base font-medium text-slate-100 hover:text-white bg-[#231259]/75 hover:bg-[#31197a]/85 border border-white/[0.16] hover:border-emerald-400/50 rounded-xl transition-all duration-200 flex items-center justify-center space-x-3 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]"
          >
            <WhatsAppBrandIcon className="w-5 h-5 text-emerald-400" />
            <span>Hablar por WhatsApp</span>
          </a>
        </motion.div>

        {/* 21st.dev-Style Glassmorphic Bento Capability Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.32 }}
          className="relative max-w-4xl mx-auto rounded-2xl bg-[#1e0f4c]/70 backdrop-blur-xl border border-white/[0.12] shadow-[0_16px_44px_rgba(14,7,40,0.38)] overflow-hidden"
        >
          {/* Specular top hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FDE68A]/50 to-transparent"
          />

          <div className="grid grid-cols-2 md:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="p-4 sm:p-5 text-left flex items-center space-x-3.5 hover:bg-white/[0.03] transition-colors duration-200"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-b from-[#45249e]/90 to-[#271463]/95 border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_4px_12px_rgba(12,6,36,0.35)] flex items-center justify-center shrink-0">
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-wider text-slate-300/80 font-medium">
                    {item.label}
                  </p>
                  <p className="text-sm font-semibold text-white truncate">
                    {item.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
