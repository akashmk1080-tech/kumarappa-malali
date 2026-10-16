import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { AayaCalculator } from './components/AayaCalculator';
import { PanchangaWidget } from './components/PanchangaWidget';
import { AboutSection } from './components/AboutSection';
import { LocationContactSection } from './components/LocationContactSection';
import { Footer } from './components/Footer';
import { AdminPortal } from './components/AdminPortal';
import { Language } from './types';
import { syncFromSupabase } from './utils/photoStorage';

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const stored = localStorage.getItem('astrologer_lang');
      return stored === 'en' ? 'en' : 'kn';
    } catch {
      return 'kn';
    }
  });

  // Background sync with Supabase on mount
  useEffect(() => {
    syncFromSupabase().catch((err) => {
      console.warn('Initial Supabase sync fallback:', err);
    });
  }, []);

  const [isAdminPortalOpen, setIsAdminPortalOpen] = useState<boolean>(false);
  const [prefilledService, setPrefilledService] = useState<string>('');

  const handleLanguageChange = (newLang: Language) => {
    setLanguage(newLang);
    try {
      localStorage.setItem('astrologer_lang', newLang);
    } catch {
      // ignore
    }
  };

  const handleSelectServiceForBooking = (serviceName: string) => {
    setPrefilledService(serviceName);
    const formSection = document.getElementById('consultation-form');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleJumpToAayaCalc = () => {
    const calcSection = document.getElementById('aaya-calculator');
    if (calcSection) {
      calcSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#1A0306] text-neutral-100 flex flex-col font-sans selection:bg-amber-500 selection:text-white">
      {/* Top Navigation Bar with Home icon, Language Switcher, links, and Admin Portal */}
      <Header
        lang={language}
        onLanguageChange={handleLanguageChange}
        onOpenAdminPortal={() => setIsAdminPortalOpen(true)}
      />

      <main className="flex-1">
        {/* Hero Section: Astrologer Kumarappa, Malali (577515), +91 8105429809, and Permanent Portrait */}
        <HeroSection
          lang={language}
          onSelectService={handleSelectServiceForBooking}
        />

        {/* 5 Specialized Services: Palmistry, Numerology, Dosha Nivarane, Aaya Calculation, Complete Problem Resolution */}
        <ServicesSection
          lang={language}
          onSelectServiceForBooking={handleSelectServiceForBooking}
          onJumpToAayaCalc={handleJumpToAayaCalc}
        />

        {/* Interactive Vastu Aaya Calculator */}
        <AayaCalculator lang={language} />

        {/* Daily Panchanga: Rahu Kaala & Muhurat */}
        <PanchangaWidget lang={language} />

        {/* About Astrologer Kumarappa, Lineage, Testimonials & FAQs */}
        <AboutSection lang={language} />

        {/* Location & Contact Section: Malali (577515), Call 8105429809, Google Maps, and Booking Form with AM/PM */}
        <LocationContactSection
          lang={language}
          selectedServicePreFill={prefilledService}
        />
      </main>

      {/* Footer with copyright & mobile quick-dial bar */}
      <Footer
        lang={language}
        onOpenAdminPortal={() => setIsAdminPortalOpen(true)}
      />

      {/* Secure Admin Portal Modal (Password / PIN protected, with Horoscope Verification & AM/PM switcher) */}
      <AdminPortal
        isOpen={isAdminPortalOpen}
        onClose={() => setIsAdminPortalOpen(false)}
        lang={language}
      />
    </div>
  );
}
