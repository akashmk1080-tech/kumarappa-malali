import React from 'react';
import { Phone, MapPin, MessageCircle, Sparkles, ShieldCheck, Compass, Calendar, Award } from 'lucide-react';
import { ASTROLOGER_INFO } from '../data/servicesData';
import { TRANSLATIONS } from '../data/translations';
import { Language } from '../types';
import { AstrologerPortrait } from './AstrologerPortrait';

interface HeroSectionProps {
  lang: Language;
  onSelectService: (serviceId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  onSelectService
}) => {
  const t = TRANSLATIONS[lang];
  const whatsappMsg =
    lang === 'kn'
      ? 'ನಮಸ್ಕಾರ ಜ್ಯೋತಿಷಿ ಕುಮಾರಪ್ಪ ಗುರೂಜಿ, ನಾನು ಜಾತಕ ಪರಿಶೀಲನೆ ಮತ್ತು ಮಾರ್ಗದರ್ಶನಕ್ಕಾಗಿ ಸಂಪರ್ಕಿಸುತ್ತಿದ್ದೇನೆ.'
      : 'Namaskara Astrologer Kumarappa Guruji, I am reaching out for horoscope consultation and guidance.';

  const whatsappUrl = `https://wa.me/91${ASTROLOGER_INFO.phoneRaw}?text=${encodeURIComponent(whatsappMsg)}`;

  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-[#25060B] via-[#1F0408] to-[#160306] text-neutral-100 py-8 sm:py-12 md:py-20 border-b border-[#D4AF37]/25">
      {/* Background Sacred Aura */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="sacredAura2" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#B45309" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#sacredAura2)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* Astrologer Portrait & Sacred Frame (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative group w-full max-w-[280px] sm:max-w-xs md:max-w-sm">
              {/* Outer Golden Temple Frame */}
              <div className="relative p-2 sm:p-2.5 rounded-3xl bg-gradient-to-b from-[#E5C158] via-[#B8860B] to-[#5C1318] shadow-2xl shadow-amber-950/70 border border-[#D4AF37]/40">
                <div className="absolute top-2 left-2 text-[#D4AF37] text-xs font-serif opacity-80">❖</div>
                <div className="absolute top-2 right-2 text-[#D4AF37] text-xs font-serif opacity-80">❖</div>
                <div className="absolute bottom-2 left-2 text-[#D4AF37] text-xs font-serif opacity-80">❖</div>
                <div className="absolute bottom-2 right-2 text-[#D4AF37] text-xs font-serif opacity-80">❖</div>

                {/* Permanent Astrologer Portrait - Responsive & clean */}
                <AstrologerPortrait lang={lang} altText={t.astrologerName} />
              </div>
            </div>
          </div>

          {/* Hero Narrative (7 cols) */}
          <div className="lg:col-span-7 flex flex-col space-y-4 sm:space-y-6">
            {/* Sacred Invocation Display */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-amber-400 font-bold">
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 shrink-0" />
              <span>{t.sacredInvocation}</span>
              <span className="text-amber-500/50">·</span>
              <span className="text-amber-300/90">{t.sacredSub}</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-1 sm:space-y-2">
              <h1 className="font-cinzel text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                {t.astrologerName}
              </h1>
              <p className="text-base sm:text-xl font-semibold text-amber-200">
                {t.astrologerTitle}
              </p>
              <p className="text-[11px] sm:text-xs text-neutral-400 font-mono">
                {t.astrologerEnSub}
              </p>
            </div>

            {/* Location & Contact Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {/* Location Card */}
              <div className="flex items-center gap-3 p-3 sm:p-3.5 rounded-xl bg-[#2D0910]/80 border border-[#D4AF37]/30 min-w-0">
                <div className="p-2 sm:p-2.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/30 shrink-0">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] sm:text-[11px] uppercase tracking-wider text-amber-400 font-semibold truncate">
                    {t.consultationLoc}
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-neutral-100 truncate">
                    {t.consultationLocVal}
                  </div>
                  <div className="text-[11px] text-neutral-400 truncate">
                    {t.consultationLocSub}
                  </div>
                </div>
              </div>

              {/* Contact Card */}
              <a
                href={`tel:${ASTROLOGER_INFO.phoneRaw}`}
                className="flex items-center gap-3 p-3 sm:p-3.5 rounded-xl bg-[#2D0910]/80 border border-[#D4AF37]/30 hover:border-amber-400/70 transition-colors group min-w-0"
              >
                <div className="p-2 sm:p-2.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/30 group-hover:bg-amber-500/20 shrink-0">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] sm:text-[11px] uppercase tracking-wider text-amber-400 font-semibold truncate">
                    {t.directPhone}
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-amber-200 group-hover:text-white transition-colors truncate">
                    +91 8105429809
                  </div>
                  <div className="text-[11px] text-emerald-400 font-medium truncate">
                    {t.availHours}
                  </div>
                </div>
              </a>
            </div>

            {/* Detailed Introduction */}
            <p className="text-neutral-200 text-xs sm:text-base leading-relaxed">
              {t.heroDesc}
            </p>

            {/* Action Buttons - Fully Reactive on any screen size */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3.5 pt-2 w-full">
              {/* Primary Call Now */}
              <a
                href={`tel:${ASTROLOGER_INFO.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 hover:from-amber-500 hover:to-amber-400 shadow-lg shadow-amber-900/40 transition-all text-xs sm:text-base w-full sm:w-auto text-center"
              >
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                <span>{t.callNow}: 8105429809</span>
              </a>

              {/* WhatsApp Chat */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 sm:py-3.5 rounded-xl font-semibold text-emerald-200 bg-emerald-950/60 hover:bg-emerald-900/80 border border-emerald-600/50 transition-all text-xs sm:text-base w-full sm:w-auto text-center"
              >
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400 shrink-0" />
                <span>{t.chatWhatsApp}</span>
              </a>

              {/* Consultation Form Jump */}
              <a
                href="#consultation-form"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 sm:py-3.5 rounded-xl font-medium text-amber-200 hover:text-white bg-white/5 hover:bg-white/10 border border-[#D4AF37]/30 transition-colors text-xs sm:text-sm w-full sm:w-auto text-center"
              >
                <Calendar className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{t.bookConsultation}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Trust Proof Strip - 1 col on small phones, 2 on tablets, 4 on desktop */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-6 sm:pt-8 border-t border-[#D4AF37]/20">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-[#27080E]/60 border border-[#D4AF37]/15">
            <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0" />
            <div className="text-xs">
              <span className="font-bold text-neutral-100 block">{t.trustConfidential}</span>
              <span className="text-neutral-400">{t.trustConfidentialSub}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg bg-[#27080E]/60 border border-[#D4AF37]/15">
            <Compass className="w-5 h-5 text-amber-400 shrink-0" />
            <div className="text-xs">
              <span className="font-bold text-neutral-100 block">{t.trustVastu}</span>
              <span className="text-neutral-400">{t.trustVastuSub}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg bg-[#27080E]/60 border border-[#D4AF37]/15">
            <MapPin className="w-5 h-5 text-amber-400 shrink-0" />
            <div className="text-xs">
              <span className="font-bold text-neutral-100 block">{t.trustMalali}</span>
              <span className="text-neutral-400">{t.trustMalaliSub}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg bg-[#27080E]/60 border border-[#D4AF37]/15">
            <Award className="w-5 h-5 text-amber-400 shrink-0" />
            <div className="text-xs">
              <span className="font-bold text-neutral-100 block">{t.trustRemedies}</span>
              <span className="text-neutral-400">{t.trustRemediesSub}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
