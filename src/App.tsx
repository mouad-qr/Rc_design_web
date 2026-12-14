import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { BacklightSection } from './components/BacklightSection';
import { ProductsSection } from './components/ProductsSection';
import { ReassuranceSection } from './components/ReassuranceSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedSupport, setSelectedSupport] = useState<string>('Cartes de visite');

  const scrollToQuote = (supportName?: string) => {
    if (supportName) {
      setSelectedSupport(supportName);
    }
    const target = document.getElementById('devis');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[var(--rc-bg-white)] text-[var(--rc-carbon)]">
        <Navbar onRequestQuote={() => scrollToQuote()} />
        <main className="flex-1">
          <HeroSection onRequestQuote={() => scrollToQuote()} />
          <ServicesSection onSelectSupport={(support) => scrollToQuote(support)} />
          <BacklightSection
            onRequestBacklightQuote={() => scrollToQuote('Backlight personnalisé')}
          />
          <ProductsSection onSelectSupport={(support) => scrollToQuote(support)} />
          <ReassuranceSection />
          <ContactSection selectedSupport={selectedSupport} />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
