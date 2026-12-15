import { useState } from 'react';
import { BRAND_INFO } from '../data/brandData';
import { WhatsAppBrandIcon } from './PremiumIcons';

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <aside
      aria-label="Atención por WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      {/* Tooltip on desktop */}
      <div
        className={`hidden md:flex items-center mr-3 px-3.5 py-1.5 rounded-xl bg-[#1b0e47]/92 border border-white/15 text-xs font-semibold text-white shadow-xl backdrop-blur-md transition-all duration-300 ${
          showTooltip ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2 pointer-events-none'
        }`}
      >
        <span>Cotiza por WhatsApp</span>
      </div>

      {/* Floating Button */}
      <a
        href={BRAND_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir por WhatsApp a Consciente Creativo (+51 991 295 365)"
        className="relative group p-3.5 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-[0_4px_25px_rgba(37,211,102,0.4)] hover:shadow-[0_6px_30px_rgba(37,211,102,0.6)] transition-all duration-300 transform hover:scale-110 active:scale-95 flex items-center justify-center"
      >
        {/* Subtle ping pulse */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366]/30 animate-pulse pointer-events-none" />

        {/* Official WhatsApp Vector Icon */}
        <WhatsAppBrandIcon className="w-7 h-7 fill-current relative z-10" />
      </a>
    </aside>
  );
}
