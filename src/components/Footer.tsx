import React from 'react';
import { Phone, MapPin, MessageCircle, Navigation, Lock } from 'lucide-react';
import { ASTROLOGER_INFO, SERVICES_LIST } from '../data/servicesData';
import { TRANSLATIONS } from '../data/translations';
import { Language } from '../types';

interface FooterProps {
  lang?: Language;
  onOpenAdminPortal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ lang = 'kn', onOpenAdminPortal }) => {
  const t = TRANSLATIONS[lang];

  const whatsappMsg =
    lang === 'kn'
      ? 'ನಮಸ್ಕಾರ ಜ್ಯೋತಿಷಿ ಕುಮಾರಪ್ಪ ಗುರೂಜಿ, ನಾನು ಸಮಾಲೋಚನೆಗಾಗಿ ಸಂಪರ್ಕಿಸುತ್ತಿದ್ದೇನೆ.'
      : 'Namaskara Astrologer Kumarappa Guruji, I am reaching out for astrological consultation.';

  const whatsappUrl = `https://wa.me/91${ASTROLOGER_INFO.phoneRaw}?text=${encodeURIComponent(whatsappMsg)}`;

  return (
    <>
      <footer className="bg-[#140305] text-neutral-300 border-t border-[#D4AF37]/25 pb-28 md:pb-10 pt-10 sm:pt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10">
            {/* Col 1 */}
            <div className="lg:col-span-5 space-y-4">
              <div className="space-y-1">
                <span className="text-xs uppercase tracking-widest text-amber-400 font-bold block">
                  {t.sacredInvocation}
                </span>
                <h3 className="font-cinzel text-2xl font-bold text-white">
                  {t.astrologerName}
                </h3>
                <p className="text-xs text-amber-300/80">
                  {t.astrologerTitle} · {t.astrologerEnSub}
                </p>
              </div>

              <p className="text-xs text-neutral-300 leading-relaxed max-w-sm">
                {lang === 'kn'
                  ? 'ಹಸ್ತಸಾಮುದ್ರಿಕಾ, ಸಂಖ್ಯಾಶಾಸ್ತ್ರ, ಗ್ರಹದೋಷ ನಿವಾರಣೆ, ವಾಸ್ತು ಆಯ ಗಣನೆ ಹಾಗೂ ಸರ್ವ ಸಮಸ್ಯೆಗಳಿಗೆ ಸಾತ್ವಿಕ, ಶಾಸ್ತ್ರೋಕ್ತ ಪರಿಹಾರ ನೀಡುವ ವಿಶ್ವಾಸಾರ್ಹ ತಾಣ.'
                  : 'A trusted Vedic sanctuary for Palmistry, Numerology, Dosha Nivarane, Vastu Aaya floor calculations, and compassionate problem resolution.'}
              </p>

              <div className="space-y-1 text-xs text-neutral-300">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>{lang === 'kn' ? 'ಮಳಲಿ, ಅಂಚೆ ಸಂಖ್ಯೆ: 577515, ಕರ್ನಾಟಕ (ಭಾರತ)' : 'Malali, PIN: 577515, Karnataka, India'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <a href={`tel:${ASTROLOGER_INFO.phoneRaw}`} className="text-amber-200 hover:underline">
                    +91 8105429809
                  </a>
                </div>
              </div>
            </div>

            {/* Col 2 */}
            <div className="lg:col-span-4 space-y-3">
              <h4 className="font-cinzel text-sm font-bold text-white uppercase tracking-wider text-amber-200">
                {t.services}
              </h4>
              <ul className="space-y-2 text-xs">
                {SERVICES_LIST.map((s) => (
                  <li key={s.id}>
                    <a
                      href="#services"
                      className="text-neutral-300 hover:text-amber-300 transition-colors flex items-center gap-1.5"
                    >
                      <span className="text-amber-500">·</span>
                      <span>{lang === 'kn' ? s.kannadaTitle : s.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3 */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="font-cinzel text-sm font-bold text-white uppercase tracking-wider text-amber-200">
                {lang === 'kn' ? 'ನೇರ ಸಂಪರ್ಕ & ಅಡ್ಮಿನ್' : 'Direct Contact & Admin'}
              </h4>
              <p className="text-xs text-neutral-300">
                {lang === 'kn'
                  ? 'ಮಳಲಿಗೆ ಬರುವ ಮುನ್ನ ಮುಂಚಿತವಾಗಿ ಕರೆ ಮಾಡಿ ಸಮಯ ನಿಗದಿಪಡಿಸಿಕೊಳ್ಳಿ.'
                  : 'Please call ahead before visiting our Malali sanctuary to confirm availability.'}
              </p>

              <div className="space-y-2 pt-1">
                <a
                  href={`tel:${ASTROLOGER_INFO.phoneRaw}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-bold text-white bg-amber-600 hover:bg-amber-500 rounded-lg transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{t.callNow}: 8105429809</span>
                </a>

                <a
                  href={ASTROLOGER_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-amber-200 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5 text-amber-400" />
                  <span>{lang === 'kn' ? 'ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ದಾರಿ' : 'Navigate on Google Maps'}</span>
                </a>

                {onOpenAdminPortal && (
                  <button
                    onClick={onOpenAdminPortal}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs text-neutral-400 hover:text-amber-300 transition-colors pt-2"
                  >
                    <Lock className="w-3 h-3" />
                    <span>{lang === 'kn' ? 'ಅಡ್ಮಿನ್ ಪೋರ್ಟಲ್ ಲಾಗಿನ್' : 'Admin Portal Login'}</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-400 gap-3">
            <p>
              &copy; {new Date().getFullYear()} {t.astrologerName}. {t.copyright}
            </p>
            <p className="text-amber-300/90 font-serif">
              {t.sacredInvocation}
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Quick Action Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#1D0407]/95 backdrop-blur-md border-t border-[#D4AF37]/30 px-3 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-2xl flex items-center justify-between gap-2">
        <a
          href={`tel:${ASTROLOGER_INFO.phoneRaw}`}
          className="flex-1 min-w-0 flex items-center justify-center gap-1.5 py-2.5 px-2 bg-gradient-to-r from-amber-600 to-amber-500 text-white font-bold rounded-xl text-xs shadow-md"
        >
          <Phone className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{t.callNow}: 8105429809</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 min-w-0 flex items-center justify-center gap-1.5 py-2.5 px-2 bg-emerald-700 hover:bg-emerald-600 text-white font-semibold rounded-xl text-xs shadow-md"
        >
          <MessageCircle className="w-3.5 h-3.5 shrink-0 text-emerald-300" />
          <span className="truncate">{t.chatWhatsApp}</span>
        </a>
      </div>
    </>
  );
};
