import { useState } from 'react';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import PortfolioSection from './components/PortfolioSection';
import PricingSection from './components/PricingSection';
import WhySection from './components/WhySection';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import StickyPhoneButton from './components/StickyPhoneButton';
import LegalModal from './components/LegalModal';

function ScrollDivider() {
  return (
    <div className="relative flex flex-col items-center justify-center py-0" style={{ height: '80px', zIndex: 20, background: '#09090b' }}>
      <span
        className="text-white/30 text-[9px] tracking-[0.45em] uppercase mb-3"
        style={{ fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.45em' }}
      >
        Scroll
      </span>
      <div className="relative flex flex-col items-center" style={{ height: '40px' }}>
        <div
          className="w-px"
          style={{
            height: '40px',
            background: 'linear-gradient(to bottom, rgba(220,38,38,0.7), rgba(255,255,255,0.08))',
            animation: 'scrollLineFlow 1.6s ease-in-out infinite',
          }}
        />
        <div
          style={{
            width: '4px',
            height: '4px',
            borderRadius: '50%',
            background: 'rgba(220,38,38,0.7)',
            marginTop: '-2px',
            animation: 'scrollDotPulse 1.6s ease-in-out infinite',
          }}
        />
      </div>
      <style>{`
        @keyframes scrollLineFlow {
          0%   { opacity: 0.2; transform: scaleY(0.4) translateY(-10px); transform-origin: top; }
          50%  { opacity: 1;   transform: scaleY(1)   translateY(0px);   transform-origin: top; }
          100% { opacity: 0.2; transform: scaleY(0.4) translateY(-10px); transform-origin: top; }
        }
        @keyframes scrollDotPulse {
          0%   { opacity: 0.2; transform: translateY(-6px); }
          50%  { opacity: 1;   transform: translateY(0px); }
          100% { opacity: 0.2; transform: translateY(-6px); }
        }
      `}</style>
    </div>
  );
}

export default function HomePage() {
  const [legalModal, setLegalModal] = useState<'confidentialitate' | 'termeni' | null>(null);

  return (
    <div className="bg-black text-white">
      <HeroSection />
      <ScrollDivider />
      <AboutSection />
      <ServicesSection />
      <PortfolioSection />
      <PricingSection />
      <WhySection />
      <FaqSection />
      <ContactSection />
      <Footer onOpenLegal={setLegalModal} />
      <StickyPhoneButton />
      <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
    </div>
  );
}
