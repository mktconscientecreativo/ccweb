import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, MessageCircle } from 'lucide-react';
import { BRAND_INFO } from '../data/brandData';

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
    { label: 'Proyectos & Producción', href: '#proyectos' },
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
          ? 'bg-[#090413]/90 backdrop-blur-md border-b border-[#31185b]/60 shadow-[0_4px_30px_rgba(0,0,0,0.5)] py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo container - Strictly using the image, NO extra text appended */}
          <a
            href="#"
            className="flex items-center group transition-transform duration-200 hover:opacity-90"
            aria-label="Consciente Creativo - Inicio"
          >
            <img
              src={BRAND_INFO.logoUrl}
              alt="Consciente Creativo"
              className="h-10 sm:h-12 w-auto max-w-[180px] sm:max-w-[220px] object-contain"
              loading="eager"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8" aria-label="Navegación principal">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200 cursor-pointer relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#d4af37] hover:after:w-full after:transition-all after:duration-200"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Header Action Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href={BRAND_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Hablar por WhatsApp con Consciente Creativo"
              className="p-2.5 rounded-full text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10 border border-emerald-500/20 transition-all duration-200"
              title="Chat directo por WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
            </a>

            <button
              onClick={() => onOpenQuote()}
              className="relative inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-slate-900 bg-gradient-to-r from-[#FDE68A] via-[#D4AF37] to-[#C29D29] hover:from-[#FFF0A8] hover:to-[#E5BF42] rounded-full shadow-[0_0_20px_rgba(212,175,55,0.25)] hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] transition-all duration-200 cursor-pointer active:scale-95"
            >
              <span>Solicitar cotización</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>

          {/* Mobile menu trigger button */}
          <div className="flex items-center space-x-3 md:hidden">
            <button
              onClick={() => onOpenQuote()}
              className="px-3 py-1.5 text-xs font-semibold text-slate-900 bg-gradient-to-r from-[#FDE68A] to-[#D4AF37] rounded-full shadow-sm"
            >
              Cotizar
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-slate-200 hover:text-white hover:bg-purple-950/50 border border-purple-900/40 focus:outline-none"
              aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#0a0414]/98 border-b border-[#31185b] backdrop-blur-xl px-4 pt-4 pb-6 mt-3 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-left px-3 py-2 text-base font-medium text-slate-200 hover:text-[#d4af37] hover:bg-purple-950/40 rounded-lg transition-colors"
              >
                {link.label}
              </button>
            ))}

            <div className="pt-4 border-t border-purple-900/40 flex flex-col space-y-3">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenQuote();
                }}
                className="w-full py-3 px-4 text-center font-semibold text-slate-900 bg-gradient-to-r from-[#FDE68A] via-[#D4AF37] to-[#C29D29] rounded-xl shadow-lg flex items-center justify-center space-x-2"
              >
                <span>Solicitar cotización</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={BRAND_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 text-center text-sm font-medium text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 rounded-xl flex items-center justify-center space-x-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Hablar por WhatsApp ({BRAND_INFO.whatsappNumber})</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
