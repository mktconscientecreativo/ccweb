import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyChooseUs from './components/WhyChooseUs';
import ServicesSection from './components/ServicesSection';
import ProductionShowcase from './components/ProductionShowcase';
import ProcessSection from './components/ProcessSection';
import QuoteSection from './components/QuoteSection';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import { GlobalAmbientCanvas } from './components/AmbientBackdrop';

export default function App() {
  const [selectedServiceForQuote, setSelectedServiceForQuote] = useState<string | undefined>(undefined);

  const handleOpenQuote = (serviceName?: string) => {
    if (serviceName) {
      setSelectedServiceForQuote(serviceName);
    }
    const element = document.getElementById('contacto');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#1d0f4a] text-[#f3f0fa] flex flex-col selection:bg-[#7c3aed] selection:text-white">
      {/* Continuous Multi-Layered Artistic Background */}
      <GlobalAmbientCanvas />

      {/* Fixed Navigation */}
      <Navbar onOpenQuote={() => handleOpenQuote()} />

      {/* Main Content Sections */}
      <main className="flex-1 relative z-10">
        <Hero onOpenQuote={() => handleOpenQuote()} />
        <WhyChooseUs onOpenQuote={() => handleOpenQuote()} />
        <ServicesSection onOpenQuote={handleOpenQuote} />
        <ProductionShowcase onOpenQuote={handleOpenQuote} />
        <ProcessSection />
        <QuoteSection initialService={selectedServiceForQuote} />
      </main>

      {/* Footer */}
      <Footer onOpenQuote={() => handleOpenQuote()} />

      {/* Persistent Official WhatsApp Floating Button */}
      <WhatsAppButton />
    </div>
  );
}
