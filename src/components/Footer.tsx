import { Mail, ArrowUp } from 'lucide-react';
import { BRAND_INFO } from '../data/brandData';
import { WhatsAppBrandIcon, InstagramBrandIcon } from './PremiumIcons';

interface FooterProps {
  onOpenQuote: () => void;
}

export default function Footer({ onOpenQuote }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 bg-[#170c3d]/95 border-t border-[#3e2287] pt-16 pb-12 text-slate-300 text-sm overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#d4af37]/50 to-transparent pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[640px] h-[180px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(139, 92, 246, 0.2) 0%, transparent 70%)',
        }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Col 1: Brand & Logo */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#" className="inline-block" aria-label="Consciente Creativo - Inicio">
              <img
                src={BRAND_INFO.logoUrl}
                alt="Consciente Creativo"
                className="h-10 sm:h-12 w-auto max-w-[200px] object-contain"
                loading="lazy"
              />
            </a>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Agencia integral especializada en producción de eventos corporativos, conferencias, ferias, streaming y experiencias de marca. Acompañamiento 1 a 1 desde la idea hasta la ejecución.
            </p>
            <p className="text-xs text-slate-500 font-medium">
              Razón Social: <span className="text-slate-300">{BRAND_INFO.legalName}</span>
            </p>
          </div>

          {/* Col 2: Servicios */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 font-display">
              Servicios
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a href="#servicios" className="hover:text-[#f2cf66] transition-colors">
                  Producción de Eventos
                </a>
              </li>
              <li>
                <a href="#servicios" className="hover:text-[#f2cf66] transition-colors">
                  Soluciones Audiovisuales & CCTV
                </a>
              </li>
              <li>
                <a href="#servicios" className="hover:text-[#f2cf66] transition-colors">
                  Streaming & Enlaces Híbridos
                </a>
              </li>
              <li>
                <a href="#servicios" className="hover:text-[#f2cf66] transition-colors">
                  Stands & Merchandising
                </a>
              </li>
              <li>
                <a href="#servicios" className="hover:text-[#f2cf66] transition-colors">
                  Diseño & Branding con Propósito
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Enlaces Rápidos */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 font-display">
              Navegación
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a href="#por-que-elegirnos" className="hover:text-[#f2cf66] transition-colors">
                  Por Qué Elegirnos
                </a>
              </li>
              <li>
                <a href="#proyectos" className="hover:text-[#f2cf66] transition-colors">
                  Tipos de Proyectos
                </a>
              </li>
              <li>
                <a href="#proceso" className="hover:text-[#f2cf66] transition-colors">
                  Metodología 1 a 1
                </a>
              </li>
              <li>
                <button
                  onClick={onOpenQuote}
                  className="text-left hover:text-[#f2cf66] transition-colors text-xs sm:text-sm"
                >
                  Solicitar Cotización
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Contacto */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 font-display">
              Contacto
            </h4>
            <div className="space-y-3 text-xs sm:text-sm">
              <a
                href={BRAND_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <WhatsAppBrandIcon className="w-4 h-4 shrink-0" />
                <span>{BRAND_INFO.whatsappNumber}</span>
              </a>

              <a
                href={`mailto:${BRAND_INFO.primaryEmail}`}
                className="flex items-center space-x-2 hover:text-[#f2cf66] transition-colors"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span className="truncate">{BRAND_INFO.primaryEmail}</span>
              </a>

              <a
                href={`mailto:${BRAND_INFO.secondaryEmail}`}
                className="flex items-center space-x-2 hover:text-[#f2cf66] transition-colors"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span className="truncate">{BRAND_INFO.secondaryEmail}</span>
              </a>

              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-pink-300 hover:text-pink-200 transition-colors pt-1"
              >
                <InstagramBrandIcon className="w-4 h-4 shrink-0" />
                <span>{BRAND_INFO.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 mt-8 border-t border-[#1c0b33] flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} {BRAND_INFO.legalName}. Todos los derechos reservados.</p>

          <button
            onClick={scrollToTop}
            className="flex items-center space-x-1.5 text-slate-400 hover:text-white transition-colors"
          >
            <span>Volver al inicio</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
