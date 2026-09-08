import { ArrowRight, Sparkles, MessageCircle, ShieldCheck, Video, Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_INFO } from '../data/brandData';

interface HeroProps {
  onOpenQuote: () => void;
}

export default function Hero({ onOpenQuote }: HeroProps) {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden bg-[#06020c]">
      {/* Background ambient lighting and gradients */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Deep violet radial glow top center */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[850px] h-[550px] bg-gradient-to-b from-[#7C3AED]/25 via-[#4C1D95]/10 to-transparent blur-3xl opacity-80" />
        {/* Warm gold ambient glow */}
        <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-[#D4AF37]/10 blur-[100px] rounded-full" />
        {/* Subtle grid pattern overlay */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`,
            backgroundSize: '32px 32px'
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Eyebrow badge */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center space-x-2.5 px-4 py-2 rounded-full bg-[#180d2e]/80 border border-[#3d1e6d] backdrop-blur-md shadow-[0_0_15px_rgba(124,58,237,0.15)] mb-8"
        >
          <span className="flex h-2 w-2 rounded-full bg-[#d4af37] animate-pulse" />
          <span className="text-xs sm:text-sm font-semibold tracking-wide text-[#f2cf66] uppercase">
            Agencia Integral de Eventos Corporativos & Experiencias de Marca
          </span>
        </motion.div>

        {/* Main H1 Title */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] max-w-5xl mx-auto mb-6 font-display"
        >
          Convertimos tus proyectos en experiencias de{' '}
          <span className="text-gold-gradient inline-block">alto nivel</span> con creatividad, orden y precisión técnica.
        </motion.h1>

        {/* Subtitle / Value summary */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-lg md:text-xl text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed mb-10"
        >
          Integramos producción integral, logística, soluciones técnicas y audiovisuales, streaming, publicidad gráfica y merchandising. Te acompañamos <strong className="text-white font-semibold">uno a uno como socio estratégico</strong> desde la concepción hasta el último aplauso.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 mb-14"
        >
          <button
            onClick={onOpenQuote}
            className="w-full sm:w-auto px-8 py-4 text-base font-bold text-slate-950 bg-gradient-to-r from-[#FDE68A] via-[#D4AF37] to-[#C29D29] hover:from-[#FFF0A8] hover:to-[#E5BF42] rounded-full shadow-[0_0_30px_rgba(212,175,55,0.3)] hover:shadow-[0_0_40px_rgba(212,175,55,0.5)] transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center space-x-3 cursor-pointer"
          >
            <span>Solicitar cotización</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <a
            href={BRAND_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-7 py-4 text-base font-medium text-slate-200 hover:text-white bg-[#15092a]/80 hover:bg-[#200e40] border border-[#3b1d70] hover:border-[#6d32c9] rounded-full transition-all duration-200 flex items-center justify-center space-x-3 backdrop-blur-md"
          >
            <MessageCircle className="w-5 h-5 text-emerald-400" />
            <span>Hablar por WhatsApp</span>
          </a>
        </motion.div>

        {/* Feature Highlights Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto pt-6 border-t border-[#231042]/70"
        >
          <div className="p-3 sm:p-4 rounded-xl bg-[#0f071e]/70 border border-[#261247] text-left flex items-start space-x-3">
            <div className="p-2 rounded-lg bg-purple-950/70 text-[#f2cf66] shrink-0 border border-purple-800/40">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">Cobertura</p>
              <p className="text-sm font-semibold text-white">Producción Integral</p>
            </div>
          </div>

          <div className="p-3 sm:p-4 rounded-xl bg-[#0f071e]/70 border border-[#261247] text-left flex items-start space-x-3">
            <div className="p-2 rounded-lg bg-purple-950/70 text-[#f2cf66] shrink-0 border border-purple-800/40">
              <Video className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">Tecnología</p>
              <p className="text-sm font-semibold text-white">Audiovisual & Streaming</p>
            </div>
          </div>

          <div className="p-3 sm:p-4 rounded-xl bg-[#0f071e]/70 border border-[#261247] text-left flex items-start space-x-3">
            <div className="p-2 rounded-lg bg-purple-950/70 text-[#f2cf66] shrink-0 border border-purple-800/40">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">Metodología</p>
              <p className="text-sm font-semibold text-white">Acompañamiento 1 a 1</p>
            </div>
          </div>

          <div className="p-3 sm:p-4 rounded-xl bg-[#0f071e]/70 border border-[#261247] text-left flex items-start space-x-3">
            <div className="p-2 rounded-lg bg-purple-950/70 text-[#f2cf66] shrink-0 border border-purple-800/40">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">Atención</p>
              <p className="text-sm font-semibold text-white">Cotización a Medida</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
