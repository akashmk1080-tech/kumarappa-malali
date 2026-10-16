import React, { useState } from 'react';
import { Home, Phone, Menu, X, Lock, Globe } from 'lucide-react';
import { ASTROLOGER_INFO } from '../data/servicesData';
import { TRANSLATIONS } from '../data/translations';
import { Language } from '../types';

interface HeaderProps {
  lang: Language;
  onLanguageChange: (newLang: Language) => void;
  onOpenAdminPortal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onLanguageChange,
  onOpenAdminPortal
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[lang];

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#24060B]/95 border-b border-[#D4AF37]/25 text-neutral-100 shadow-lg">
      {/* Sacred Invocation Micro-Ribbon - Only Om Namah Shivaya */}
      <div className="bg-gradient-to-r from-[#180306] via-[#380911] to-[#180306] border-b border-[#D4AF37]/20 py-1 sm:py-1.5 px-3 text-center shadow-inner">
        <p className="text-[11px] sm:text-sm text-amber-300 font-bold tracking-widest flex items-center justify-center gap-1.5 sm:gap-2">
          <span className="text-amber-400 font-serif text-xs sm:text-sm">ॐ</span>
          <span className="tracking-widest">{t.sacredInvocation}</span>
          <span className="text-amber-400 font-serif text-xs sm:text-sm">ॐ</span>
        </p>
      </div>

      {/* Main Top Bar (Responsive across all phone widths) */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 sm:gap-4 md:gap-6 h-16 sm:h-20">
          {/* Zone 1: Home Symbol + Brand Title (Auto truncates gracefully on ultra-small screens) */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 sm:flex-initial">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-900/40 border border-amber-500/40 text-amber-300 hover:text-white hover:border-amber-400 transition-all shadow-inner shrink-0"
              title={lang === 'kn' ? 'ಮುಖಪುಟಕ್ಕೆ ಹೋಗಿ (Home)' : 'Go to Home'}
              aria-label="Home"
            >
              <Home className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:scale-110" />
            </a>

            <div className="flex flex-col min-w-0">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="font-cinzel text-sm sm:text-lg lg:text-xl font-bold tracking-tight text-amber-100 hover:text-amber-300 transition-colors truncate"
              >
                {t.astrologerName}
              </a>
              <span className="text-[10px] sm:text-[11px] text-amber-400/80 tracking-wider font-medium truncate">
                {lang === 'kn' ? 'ಮಳಲಿ (577515)' : 'Malali, Karnataka (577515)'}
              </span>
            </div>
          </div>

          {/* Zone 2: Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-5 text-sm font-medium text-neutral-200">
            <button
              onClick={() => scrollToSection('services')}
              className="hover:text-amber-300 transition-colors whitespace-nowrap shrink-0"
            >
              {t.services}
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="hover:text-amber-300 transition-colors whitespace-nowrap shrink-0"
            >
              {t.about}
            </button>
            <button
              onClick={() => scrollToSection('aaya-calculator')}
              className="hover:text-amber-300 transition-colors whitespace-nowrap shrink-0"
            >
              {t.aayaCalc}
            </button>
            <button
              onClick={() => scrollToSection('panchanga')}
              className="hover:text-amber-300 transition-colors whitespace-nowrap shrink-0"
            >
              {t.panchanga}
            </button>
            <button
              onClick={() => scrollToSection('contact-location')}
              className="hover:text-amber-300 transition-colors whitespace-nowrap shrink-0"
            >
              {t.contact}
            </button>
          </nav>

          {/* Zone 3: Language Switcher + Admin Portal + Call Now */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Simple Language Toggle Switcher (ಕನ್ನಡ / English) */}
            <div className="flex items-center p-0.5 bg-[#140305] border border-[#D4AF37]/45 rounded-xl shadow-inner shrink-0">
              <button
                type="button"
                onClick={() => onLanguageChange('kn')}
                className={`px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs font-bold rounded-lg transition-all ${
                  lang === 'kn'
                    ? 'bg-gradient-to-r from-amber-600 to-amber-500 text-white shadow-md ring-1 ring-amber-300/40'
                    : 'text-neutral-300 hover:text-white'
                }`}
                title="ಕನ್ನಡಕ್ಕೆ ಬದಲಾಯಿಸಿ"
              >
                ಕನ್ನಡ
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                className={`px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs font-bold rounded-lg transition-all ${
                  lang === 'en'
                    ? 'bg-gradient-to-r from-amber-600 to-amber-500 text-white shadow-md ring-1 ring-amber-300/40'
                    : 'text-neutral-300 hover:text-white'
                }`}
                title="Switch to English"
              >
                English
              </button>
            </div>

            {/* Admin Portal Button */}
            <button
              onClick={onOpenAdminPortal}
              className="inline-flex items-center gap-1 p-2 sm:px-3 sm:py-1.5 text-xs font-semibold text-amber-300/90 hover:text-white bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 rounded-lg transition-colors shrink-0"
              title={lang === 'kn' ? 'ಅಡ್ಮಿನ್ ಪೋರ್ಟಲ್ ಪ್ರವೇಶ' : 'Admin Portal (Login)'}
              aria-label="Admin Portal"
            >
              <Lock className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden md:inline">{t.admin}</span>
            </button>

            {/* Primary Action: Call Now (Desktop / Tablet) */}
            <a
              href={`tel:${ASTROLOGER_INFO.phoneRaw}`}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 hover:from-amber-500 hover:to-amber-400 rounded-xl shadow-md transition-all whitespace-nowrap shrink-0"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{t.callNow}</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 sm:p-2 text-amber-300 hover:text-white rounded-lg hover:bg-white/10 shrink-0"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#1D0408] border-b border-[#D4AF37]/30 px-4 sm:px-5 py-4 space-y-3.5 animate-fadeIn">
          {/* Mobile Language Switcher Row */}
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-black/40 border border-white/10">
            <span className="text-xs text-neutral-300 font-semibold flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-amber-400" />
              <span>ಭಾಷೆ / Language:</span>
            </span>
            <div className="flex items-center p-0.5 bg-[#140305] border border-[#D4AF37]/45 rounded-xl">
              <button
                type="button"
                onClick={() => onLanguageChange('kn')}
                className={`px-3 py-1 text-xs font-bold rounded-lg ${
                  lang === 'kn' ? 'bg-amber-600 text-white' : 'text-neutral-300'
                }`}
              >
                ಕನ್ನಡ
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                className={`px-3 py-1 text-xs font-bold rounded-lg ${
                  lang === 'en' ? 'bg-amber-600 text-white' : 'text-neutral-300'
                }`}
              >
                English
              </button>
            </div>
          </div>

          <div className="flex flex-col space-y-1 text-sm font-medium">
            <button
              onClick={() => scrollToSection('services')}
              className="text-left py-2.5 px-3 rounded-lg hover:bg-white/5 text-amber-100 flex items-center justify-between"
            >
              <span>{t.services}</span>
              <span className="text-xs text-amber-400/60">→</span>
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-left py-2.5 px-3 rounded-lg hover:bg-white/5 text-amber-100 flex items-center justify-between"
            >
              <span>{t.about}</span>
              <span className="text-xs text-amber-400/60">→</span>
            </button>
            <button
              onClick={() => scrollToSection('aaya-calculator')}
              className="text-left py-2.5 px-3 rounded-lg hover:bg-white/5 text-amber-100 flex items-center justify-between"
            >
              <span>{t.aayaCalc}</span>
              <span className="text-xs text-amber-400/60">→</span>
            </button>
            <button
              onClick={() => scrollToSection('panchanga')}
              className="text-left py-2.5 px-3 rounded-lg hover:bg-white/5 text-amber-100 flex items-center justify-between"
            >
              <span>{t.panchanga}</span>
              <span className="text-xs text-amber-400/60">→</span>
            </button>
            <button
              onClick={() => scrollToSection('contact-location')}
              className="text-left py-2.5 px-3 rounded-lg hover:bg-white/5 text-amber-100 flex items-center justify-between"
            >
              <span>{t.contact}</span>
              <span className="text-xs text-amber-400/60">→</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdminPortal();
              }}
              className="flex items-center gap-2 text-left py-2.5 px-3 rounded-lg bg-amber-500/10 text-amber-300 border border-amber-500/30"
            >
              <Lock className="w-4 h-4 text-amber-400" />
              <span>{lang === 'kn' ? 'ಅಡ್ಮಿನ್ ಪೋರ್ಟಲ್ (Admin Login)' : 'Admin Portal (Login)'}</span>
            </button>
          </div>

          <div className="pt-2 border-t border-amber-500/20">
            <a
              href={`tel:${ASTROLOGER_INFO.phoneRaw}`}
              className="w-full flex items-center justify-center gap-2 py-3 text-sm font-bold text-white bg-amber-600 hover:bg-amber-500 rounded-xl shadow"
            >
              <Phone className="w-4 h-4" />
              <span>{t.callNow}: +91 {ASTROLOGER_INFO.phoneRaw}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
