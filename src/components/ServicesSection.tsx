import React from 'react';
import { SERVICES_LIST, ASTROLOGER_INFO } from '../data/servicesData';
import { TRANSLATIONS } from '../data/translations';
import { ServiceItem, Language } from '../types';
import {
  Sparkles,
  Hand,
  Hash,
  Flame,
  Home,
  CheckCircle2,
  ArrowRight,
  Calculator,
  PhoneCall
} from 'lucide-react';

interface ServicesSectionProps {
  lang?: Language;
  onSelectServiceForBooking: (serviceName: string) => void;
  onJumpToAayaCalc: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  lang = 'kn',
  onSelectServiceForBooking,
  onJumpToAayaCalc
}) => {
  const t = TRANSLATIONS[lang];

  const renderServiceIcon = (type: ServiceItem['iconType']) => {
    switch (type) {
      case 'palmistry':
        return <Hand className="w-6 h-6 text-amber-400" />;
      case 'numerology':
        return <Hash className="w-6 h-6 text-amber-400" />;
      case 'dosha':
        return <Flame className="w-6 h-6 text-amber-400" />;
      case 'aaya':
        return <Home className="w-6 h-6 text-amber-400" />;
      case 'resolution':
        return <Sparkles className="w-6 h-6 text-amber-400" />;
      default:
        return <Sparkles className="w-6 h-6 text-amber-400" />;
    }
  };

  return (
    <section id="services" className="py-16 md:py-24 bg-[#1E0407] text-neutral-100 relative">
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-amber-400 uppercase">
            <span className="font-serif">ॐ</span>
            <span>{t.sacredInvocation}</span>
            <span className="font-serif">ॐ</span>
          </div>

          <h2 className="font-cinzel text-3xl sm:text-4xl font-bold text-white tracking-tight">
            {t.servicesSub}
          </h2>

          <p className="text-sm sm:text-base text-neutral-200 leading-relaxed">
            {t.servicesDesc}
          </p>
        </div>

        {/* 5 Distinct Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES_LIST.map((service, index) => {
            const isMarquee = service.id === 'aaya-calculation' || service.id === 'problem-resolution';
            const indexFormatted = String(index + 1).padStart(2, '0');
            const displayTitle = lang === 'kn' ? service.kannadaTitle : service.title;
            const displayTagline = lang === 'kn' ? service.kannadaTagline : service.tagline;
            const displayDesc = lang === 'kn' ? service.kannadaDescription : service.description;
            const displayKeyPoints = lang === 'kn' ? service.kannadaKeyPoints : service.keyPoints;
            const displayBasis = lang === 'kn' ? service.kannadaScripturalBasis : service.scripturalBasis;

            return (
              <div
                key={service.id}
                className={`group relative rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ${
                  isMarquee
                    ? 'bg-gradient-to-br from-[#2D0910] via-[#24060B] to-[#1C0407] border-2 border-[#D4AF37]/50 shadow-xl'
                    : 'bg-[#26070C] border border-[#D4AF37]/30 hover:border-amber-400/60 shadow-lg'
                } hover:-translate-y-1 hover:shadow-2xl hover:shadow-amber-950/40`}
              >
                <div>
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#D4AF37]/20">
                    <span className="font-cinzel text-xs font-bold text-amber-400 tracking-widest">
                      {indexFormatted}. {lang === 'kn' ? 'ಸೇವೆ' : 'SERVICE'}
                    </span>
                    <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center group-hover:scale-110 group-hover:bg-amber-500/20 transition-all">
                      {renderServiceIcon(service.iconType)}
                    </div>
                  </div>

                  <div className="space-y-1 mb-3">
                    <h3 className="font-cinzel text-lg sm:text-xl font-bold text-white group-hover:text-amber-200 transition-colors">
                      {displayTitle}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-neutral-300 font-medium italic mb-4 leading-relaxed text-amber-100/90">
                    &ldquo;{displayTagline}&rdquo;
                  </p>

                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed mb-5">
                    {displayDesc}
                  </p>

                  <div className="space-y-2 mb-6 pt-3 border-t border-white/5">
                    <div className="text-[11px] uppercase tracking-wider text-amber-400 font-semibold">
                      {lang === 'kn' ? 'ಪ್ರಮುಖ ಪರಿಶೀಲನೆಗಳು:' : 'Key Consultation Highlights:'}
                    </div>
                    <ul className="space-y-1.5 text-xs text-neutral-200">
                      {displayKeyPoints.map((point, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-[11px] text-amber-300/80 italic pt-2">
                      {displayBasis}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#D4AF37]/20 flex flex-col sm:flex-row gap-2 mt-2">
                  <button
                    onClick={() => onSelectServiceForBooking(displayTitle)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold text-white bg-amber-600 hover:bg-amber-500 rounded-lg transition-colors whitespace-nowrap shadow-sm"
                  >
                    <span>{t.serviceCardBtn}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  {service.id === 'aaya-calculation' && (
                    <button
                      onClick={onJumpToAayaCalc}
                      className="inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-medium text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 rounded-lg transition-colors whitespace-nowrap"
                    >
                      <Calculator className="w-3.5 h-3.5" />
                      <span>{t.testAayaBtn}</span>
                    </button>
                  )}

                  <a
                    href={`tel:${ASTROLOGER_INFO.phoneRaw}`}
                    className="inline-flex items-center justify-center p-2 text-amber-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors"
                    title={t.callNow}
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-[#29080E] via-[#350B13] to-[#29080E] border border-[#D4AF37]/35 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-1">
            <h4 className="font-cinzel text-base font-bold text-white">
              {t.needClarification}
            </h4>
            <p className="text-xs text-neutral-300">
              {t.needClarificationSub}
            </p>
          </div>
          <a
            href={`tel:${ASTROLOGER_INFO.phoneRaw}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-white bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-xs sm:text-sm whitespace-nowrap shadow"
          >
            <PhoneCall className="w-4 h-4" />
            <span>{t.callNow}: 8105429809</span>
          </a>
        </div>
      </div>
    </section>
  );
};
