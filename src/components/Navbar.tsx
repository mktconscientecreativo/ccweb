import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { BRAND_INFO } from '../data/brandData';
import { WhatsAppBrandIcon } from './PremiumIcons';

interface NavbarProps {
  onOpenQuote: (service?: string) => void;
}

export default function Navbar({ onOpenQuote }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Servicios', href: '#servicios' },
    { label: 'Por Qué Elegirnos', href: '#por-que-elegirnos' },
    { label: 'Tipos de Proyectos', href: '#proyectos' },
    { label: 'Proceso', href: '#proceso' },
    { label: 'Contacto', href: '#contacto' },
  ];

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#1b0e47]/78 backdrop-blur-xl border-b border-white/[0.08] py-3'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8">
          {/* Zone 1: Brand Mark */}
          <a
            href="#"
            className="flex items-center shrink-0 transition-opacity duration-200 hover:opacity-90"
            aria-label="Consciente Creativo - Inicio"
          >
            <img
              src={BRAND_INFO.logoUrl}
              alt="Consciente Creativo"
              className="h-9 sm:h-11 w-auto max-w-[175px] sm:max-w-[205px] object-contain"
              loading="eager"
            />
          </a>

          {/* Zone 2: Minimalist Single-Line Navigation */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Navegación principal">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-[13.5px] font-medium tracking-wide text-slate-200/85 hover:text-white transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-gradient-to-r after:from-[#FDE68A] after:to-[#D4AF37] hover:after:w-full after:transition-all after:duration-200"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="hidden md:flex items-center shrink-0">
            <button
              onClick={() => onOpenQuote()}
              className="group relative inline-flex items-center justify-center px-4 py-2 text-[13px] font-semibold text-slate-950 bg-gradient-to-r from-[#FDE68A] via-[#F2CF66] to-[#D4AF37] hover:from-[#FFF3B0] hover:to-[#E5BF42] rounded-lg shadow-[0_2px_14px_rgba(212,175,55,0.22)] hover:shadow-[0_4px_20px_rgba(212,175,55,0.38)] transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 active:scale-[0.98]"
            >
              <span>Solicitar cotización</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>

          {/* Mobile Trigger */}
          <div className="flex items-center gap-2.5 md:hidden shrink-0">
            <button
              onClick={() => onOpenQuote()}
              className="px-3.5 py-2 text-xs font-semibold text-slate-950 bg-gradient-to-r from-[#FDE68A] to-[#D4AF37] rounded-lg whitespace-nowrap shrink-0"
            >
              Cotizar
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-slate-200 hover:text-white hover:bg-white/[0.06] border border-white/[0.1] focus:outline-none"
              aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#1b0e47]/95 border-b border-white/[0.1] backdrop-blur-xl px-4 pt-4 pb-6 mt-3 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-left px-3 py-2.5 text-base font-medium text-slate-200 hover:text-[#f2cf66] hover:bg-white/[0.05] rounded-lg transition-colors"
              >
                {link.label}
              </button>
            ))}

            <div className="pt-4 mt-2 border-t border-white/[0.08] flex flex-col space-y-2.5">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenQuote();
                }}
                className="w-full py-3 px-4 text-center font-semibold text-slate-950 bg-gradient-to-r from-[#FDE68A] via-[#D4AF37] to-[#C29D29] rounded-xl shadow-lg flex items-center justify-center space-x-2"
              >
                <span>Solicitar cotización</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={BRAND_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 text-center text-sm font-medium text-emerald-300 bg-emerald-950/40 border border-emerald-500/30 rounded-xl flex items-center justify-center space-x-2"
              >
                <WhatsAppBrandIcon className="w-4 h-4 text-emerald-400" />
                <span>Hablar por WhatsApp ({BRAND_INFO.whatsappNumber})</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
