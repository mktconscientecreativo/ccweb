import { useState, useEffect, FormEvent } from 'react';
import { 
  Send, 
  MessageCircle, 
  Mail, 
  Instagram, 
  CheckCircle2, 
  Phone,
  Sparkles 
} from 'lucide-react';
import { BRAND_INFO, SERVICE_CATEGORIES } from '../data/brandData';
import { QuoteFormData } from '../types';

interface QuoteSectionProps {
  initialService?: string;
}

export default function QuoteSection({ initialService }: QuoteSectionProps) {
  const [formData, setFormData] = useState<QuoteFormData>({
    name: '',
    company: '',
    contact: '',
    service: initialService || 'Producción Integral de Eventos',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  const serviceOptions = [
    'Producción Integral de Eventos',
    'Conferencias & Congresos',
    'Soluciones Audiovisuales & CCTV',
    'Streaming Profesional & Enlaces Híbridos',
    'Stands Feriales & Publicidad Gráfica',
    'Merchandising de Alta Gama',
    'Diseño & Branding con Propósito',
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.contact) return;

    setIsSubmitting(true);
    // Simulate instantaneous processing & confirmation
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 700);
  };

  const handleWhatsAppDirect = () => {
    const text = encodeURIComponent(
      `Hola Consciente Creativo, mi nombre es ${formData.name || 'un cliente'}${
        formData.company ? ` de la empresa ${formData.company}` : ''
      }. Me gustaría solicitar una cotización para el servicio de: ${formData.service}.${
        formData.message ? ` Detalle: ${formData.message}` : ''
      }`
    );
    window.open(`https://wa.me/${BRAND_INFO.whatsappRaw}?text=${text}`, '_blank');
  };

  return (
    <section id="contacto" className="py-24 relative bg-[#090314] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-[#7c3aed]/15 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[350px] h-[350px] bg-[#d4af37]/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Context & Direct Channels */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#180d2e] border border-[#361863] mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#f2cf66]" />
              <span className="text-xs font-semibold text-[#f2cf66] tracking-wider uppercase">
                Hablemos de tu Proyecto
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-5 font-display">
              Solicita tu <span className="text-gold-gradient">cotización a medida</span>
            </h2>

            <p className="text-slate-300 text-base leading-relaxed mb-8">
              Cuéntanos brevemente sobre tu evento o requerimiento. Nos pondremos en contacto contigo para conversar uno a uno y estructurar la mejor propuesta técnica y logística.
            </p>

            {/* Direct Contact Cards */}
            <div className="space-y-4 mb-8">
              <a
                href={BRAND_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center p-4 rounded-xl bg-[#120724] border border-[#29134a] hover:border-emerald-500/50 transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-950/60 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform shrink-0 mr-4">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium">WhatsApp Directo</p>
                  <p className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors">
                    {BRAND_INFO.whatsappNumber}
                  </p>
                </div>
              </a>

              <div className="p-4 rounded-xl bg-[#120724] border border-[#29134a]">
                <div className="flex items-start">
                  <div className="w-10 h-10 rounded-lg bg-purple-950/60 border border-purple-800/40 flex items-center justify-center text-[#f2cf66] shrink-0 mr-4 mt-0.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium mb-1">Correos de Contacto</p>
                    <a
                      href={`mailto:${BRAND_INFO.primaryEmail}`}
                      className="text-sm font-semibold text-white hover:text-[#d4af37] block transition-colors"
                    >
                      {BRAND_INFO.primaryEmail}
                    </a>
                    <a
                      href={`mailto:${BRAND_INFO.secondaryEmail}`}
                      className="text-sm font-semibold text-slate-300 hover:text-[#d4af37] block mt-1 transition-colors"
                    >
                      {BRAND_INFO.secondaryEmail}
                    </a>
                  </div>
                </div>
              </div>

              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center p-4 rounded-xl bg-[#120724] border border-[#29134a] hover:border-[#d4af37]/40 transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-lg bg-pink-950/40 border border-pink-700/30 flex items-center justify-center text-pink-400 group-hover:scale-105 transition-transform shrink-0 mr-4">
                  <Instagram className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium">Instagram Oficial</p>
                  <p className="text-sm font-bold text-white group-hover:text-[#f2cf66] transition-colors">
                    {BRAND_INFO.instagramHandle}
                  </p>
                </div>
              </a>
            </div>

            <div className="p-4 rounded-xl bg-[#160a2b]/80 border border-[#36165e] text-xs text-slate-300 leading-relaxed">
              <span className="font-semibold text-white">Tranquilidad Garantizada:</span> Evaluamos tus requerimientos con confidencialidad y sin compromisos. Sin formularios técnicos extensos ni preguntas innecesarias.
            </div>
          </div>

          {/* Right Column: Brief Quote Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-10 rounded-3xl bg-[#110722] border border-[#2e1554] shadow-2xl relative">
              {isSubmitted ? (
                <div className="text-center py-12 px-4 animate-in fade-in duration-300">
                  <div className="w-16 h-16 rounded-full bg-emerald-950 border border-emerald-500/40 flex items-center justify-center text-emerald-400 mx-auto mb-6">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3 font-display">
                    ¡Solicitud Recibida con Éxito!
                  </h3>
                  <p className="text-slate-300 text-sm sm:text-base max-w-md mx-auto mb-8 leading-relaxed">
                    Gracias por contactar a <strong className="text-white">Consciente Creativo</strong>, {formData.name}. Un asesor especializado revisará los detalles y te responderá a la brevedad.
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                      onClick={handleWhatsAppDirect}
                      className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-slate-950 bg-gradient-to-r from-emerald-400 to-emerald-500 hover:from-emerald-300 hover:to-emerald-400 flex items-center justify-center space-x-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Continuar conversación por WhatsApp</span>
                    </button>
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          name: '',
                          company: '',
                          contact: '',
                          service: 'Producción Integral de Eventos',
                          message: '',
                        });
                      }}
                      className="w-full sm:w-auto px-5 py-3.5 rounded-xl text-sm font-semibold text-slate-300 hover:text-white bg-[#1a0c33] border border-[#3b1c6e]"
                    >
                      Enviar otra consulta
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-1 font-display">
                      Formulario de Cotización Rápida
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400">
                      Completa los campos básicos para iniciar la conversación.
                    </p>
                  </div>

                  {/* Name and Company in 2 columns */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                        Nombre Completo <span className="text-[#d4af37]">*</span>
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Ej. Rodrigo Mendoza"
                        className="w-full px-4 py-3 rounded-xl bg-[#170a2f] border border-[#31165a] text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="company" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                        Empresa / Organización <span className="text-slate-500">(opcional)</span>
                      </label>
                      <input
                        id="company"
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Ej. Corporación Andina"
                        className="w-full px-4 py-3 rounded-xl bg-[#170a2f] border border-[#31165a] text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] transition-all"
                      />
                    </div>
                  </div>

                  {/* WhatsApp or Email */}
                  <div>
                    <label htmlFor="contact" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      WhatsApp o Correo Electrónico <span className="text-[#d4af37]">*</span>
                    </label>
                    <input
                      id="contact"
                      type="text"
                      required
                      value={formData.contact}
                      onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                      placeholder="Ej. +51 987 654 321 o diego@empresa.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#170a2f] border border-[#31165a] text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] transition-all"
                    />
                  </div>

                  {/* Service Selection */}
                  <div>
                    <label htmlFor="service-select" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Servicio Principal de Interés
                    </label>
                    <select
                      id="service-select"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#170a2f] border border-[#31165a] text-white text-sm focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] transition-all cursor-pointer"
                    >
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#110722] text-white">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      ¿En qué podemos ayudarte? / Mensaje breve
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Cuéntanos brevemente sobre fecha estimada, tipo de evento o lo que tienes en mente..."
                      className="w-full px-4 py-3 rounded-xl bg-[#170a2f] border border-[#31165a] text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] transition-all resize-none"
                    />
                  </div>

                  {/* Submit buttons */}
                  <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:flex-1 py-4 px-6 text-sm font-bold text-slate-950 bg-gradient-to-r from-[#FDE68A] via-[#D4AF37] to-[#C29D29] hover:from-[#FFF0A8] hover:to-[#E5BF42] rounded-xl shadow-[0_0_25px_rgba(212,175,55,0.3)] transition-all duration-200 flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-70 active:scale-[0.99]"
                    >
                      {isSubmitting ? (
                        <span>Enviando solicitud...</span>
                      ) : (
                        <>
                          <span>Solicitar cotización</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleWhatsAppDirect}
                      className="w-full sm:w-auto py-4 px-5 text-sm font-semibold text-emerald-400 hover:text-emerald-300 bg-emerald-950/40 hover:bg-emerald-950/70 border border-emerald-500/30 rounded-xl transition-all duration-200 flex items-center justify-center space-x-2 cursor-pointer"
                      title="Enviar por WhatsApp"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span className="hidden sm:inline">WhatsApp</span>
                      <span className="sm:hidden">Hablar por WhatsApp</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
