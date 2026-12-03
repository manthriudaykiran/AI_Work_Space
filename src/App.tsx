import { useState, useCallback } from 'react';
import { BRAND, hasExternalBookingUrl } from './config/brand';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProblemsSection } from './components/ProblemsSection';
import { ServicesSection } from './components/ServicesSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { AboutSection } from './components/AboutSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BookCallModal } from './components/BookCallModal';

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  const handleBookCall = useCallback(() => {
    if (hasExternalBookingUrl()) {
      window.location.href = BRAND.bookCallUrl;
      return;
    }
    setBookingModalOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#F9F5F0] text-[#2E2E2E]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#2E2E2E] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#F9F5F0]"
      >
        Skip to content
      </a>

      <Header onBookCall={handleBookCall} />

      <main id="main-content">
        <HeroSection onBookCall={handleBookCall} />
        <ProblemsSection />
        <ServicesSection onBookCall={handleBookCall} />
        <BeforeAfterSection />
        <HowItWorksSection onBookCall={handleBookCall} />
        <AboutSection />
        <FaqSection />
        <ContactSection onBookCall={handleBookCall} />
      </main>

      <Footer />

      <BookCallModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
      />
    </div>
  );
}
