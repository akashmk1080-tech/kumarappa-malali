import React, { useState, useEffect } from 'react';
import { ShieldCheck, BookOpen, HeartHandshake, Award, Quote, Star, MessageSquare } from 'lucide-react';
import { FAQS, ASTROLOGER_INFO } from '../data/servicesData';
import { TRANSLATIONS } from '../data/translations';
import { Language, ReviewItem } from '../types';
import { getStoredReviews } from '../utils/photoStorage';

interface AboutSectionProps {
  lang?: Language;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ lang = 'kn' }) => {
  const t = TRANSLATIONS[lang];
  const [reviews, setReviews] = useState<ReviewItem[]>(() => getStoredReviews());

  useEffect(() => {
    const handleReviewsUpdated = () => {
      setReviews(getStoredReviews());
    };
    window.addEventListener('astrologer_reviews_updated', handleReviewsUpdated);
    return () => {
      window.removeEventListener('astrologer_reviews_updated', handleReviewsUpdated);
    };
  }, []);

  return (
    <section id="about" className="py-16 md:py-24 bg-[#1F0408] text-neutral-100 border-t border-[#D4AF37]/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-xs font-semibold tracking-widest text-amber-400 uppercase">
            {t.sacredInvocation} · {t.aboutSub}
          </span>
          <h2 className="font-cinzel text-3xl sm:text-4xl font-bold text-white tracking-tight">
            {t.aboutTitle}
          </h2>
          <p className="text-sm sm:text-base text-neutral-200 leading-relaxed">
            {t.aboutDesc}
          </p>
        </div>

        {/* 2-Column Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          <div className="lg:col-span-7 space-y-5">
            <h3 className="font-cinzel text-2xl font-bold text-amber-200">
              {t.aboutTradition}
            </h3>
            <p className="text-sm sm:text-base text-neutral-200 leading-relaxed">
              {lang === 'kn'
                ? 'ಜ್ಯೋತಿಷ್ಯವು ಕೇವಲ ಭವಿಷ್ಯ ನುಡಿಯುವುದಲ್ಲ, ಅದು ಕಷ್ಟದ ಹಾದಿಯಲ್ಲಿ ಮುನ್ನಡೆಯಲು ಭಗವಂತನು ನೀಡಿರುವ ಮಾರ್ಗದರ್ಶಿ ಬೆಳಕು. ಜ್ಯೋತಿಷಿ ಕುಮಾರಪ್ಪನವರು ದಶಕಗಳಿಂದ ವೈದಿಕ ಹೋರಾ ಶಾಸ್ತ್ರ, ಸಾಮುದ್ರಿಕಾ ಶಾಸ್ತ್ರ, ಸಂಖ್ಯಾಶಾಸ್ತ್ರ ಮತ್ತು ಗೃಹ ನಿರ್ಮಾಣ ವಾಸ್ತು ಗ್ರಂಥಗಳನ್ನು ಆಳವಾಗಿ ಅಧ್ಯಯನ ಮಾಡಿ ಸಿದ್ಧಿ ಪಡೆದಿದ್ದಾರೆ.'
                : 'Astrology is not merely predicting future events; it is a sacred beacon of light to navigate life’s karmic crossroads with peace and courage. Astrologer Kumarappa has dedicated decades to studying the ancient classics of Vedic Hora Shastra, Samudrika Palmistry, Numerology, and Vishwakarma Vastu Shastra.'}
            </p>
            <p className="text-sm sm:text-base text-neutral-200 leading-relaxed">
              {lang === 'kn'
                ? 'ಮಳಲಿಯಲ್ಲಿರುವ ಅವರ ಶಾಖೆಗೆ ದಾವಣಗೆರೆ, ಚನ್ನಗಿರಿ, ಶಿವಮೊಗ್ಗ, ಚಿತ್ರದುರ್ಗ ಹಾಗೂ ಕರ್ನಾಟಕದ ನಾನಾ ಭಾಗಗಳಿಂದ ಭಕ್ತಾದಿಗಳು ಆಗಮಿಸಿ ತಮ್ಮ ಕಷ್ಟ-ಕಾರ್ಪಣ್ಯಗಳಿಗೆ ಶಾಂತಿಯುತ ಪರಿಹಾರ ಕಂಡುಕೊಂಡಿದ್ದಾರೆ.'
                : 'Devotees and seekers from Davangere, Channagiri, Shivamogga, Chitradurga, and all parts of Karnataka visit his sanctuary in Malali, discovering enduring peace, clarity, and prosperity.'}
            </p>

            {/* 4 Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
              <div className="p-4 rounded-xl bg-[#28070D] border border-[#D4AF37]/25">
                <BookOpen className="w-5 h-5 text-amber-400 mb-2" />
                <h4 className="text-sm font-bold text-white mb-1">
                  {lang === 'kn' ? 'ಶಾಸ್ತ್ರೋಕ್ತ ನಿಷ್ಠೆ' : 'Scriptural Fidelity'}
                </h4>
                <p className="text-xs text-neutral-300">
                  {lang === 'kn'
                    ? 'ಪರಾಶರ ಮತ್ತು ವಿಶ್ವಕರ್ಮ ವಾಸ್ತು ನಿಯಮಾವಳಿಗಳ ನಿಖರ ಪಾಲನೆ.'
                    : 'Uncompromising adherence to classical Parashari and Vishwakarma Vedic scriptures.'}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#28070D] border border-[#D4AF37]/25">
                <HeartHandshake className="w-5 h-5 text-amber-400 mb-2" />
                <h4 className="text-sm font-bold text-white mb-1">
                  {lang === 'kn' ? 'ಸಾಂತ್ವನ & ಕರುಣೆ' : 'Compassionate Guidance'}
                </h4>
                <p className="text-xs text-neutral-300">
                  {lang === 'kn'
                    ? 'ಪ್ರತಿಯೊಬ್ಬರ ಕಷ್ಟಗಳನ್ನು ತಾಳ್ಮೆಯಿಂದ ಆಲಿಸಿ ಪರಿಹಾರ ಸೂಚಿಸುವ ಶೈಲಿ.'
                    : 'Listening with patience and deep empathy, guiding without fear-mongering.'}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#28070D] border border-[#D4AF37]/25">
                <ShieldCheck className="w-5 h-5 text-amber-400 mb-2" />
                <h4 className="text-sm font-bold text-white mb-1">
                  {lang === 'kn' ? 'ಆಡಂಬರವಿಲ್ಲದ ಪರಿಹಾರ' : 'Sattvic Remedies'}
                </h4>
                <p className="text-xs text-neutral-300">
                  {lang === 'kn'
                    ? 'ದುಬಾರಿ ಯಾಗಗಳಿಲ್ಲದೆ ಸರಳ, ಸಾತ್ವಿಕ ಮತ್ತು ಪರಿಣಾಮಕಾರಿ ಪರಿಹಾರಗಳು.'
                    : 'Simple, peaceful mantras and scriptural remedies without exorbitant costs.'}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#28070D] border border-[#D4AF37]/25">
                <Award className="w-5 h-5 text-amber-400 mb-2" />
                <h4 className="text-sm font-bold text-white mb-1">
                  {lang === 'kn' ? '25+ ವರ್ಷಗಳ ಸೇವೆ' : '25+ Years Experience'}
                </h4>
                <p className="text-xs text-neutral-300">
                  {lang === 'kn'
                    ? 'ಮಳಲಿ ಪರಿಸರದಲ್ಲಿ ಸಾವಿರಾರು ಕುಟುಂಬಗಳಿಗೆ ನೆಮ್ಮದಿ ತಂದಿರುವ ಅನುಭವ.'
                    : 'Decades of trusted service across Malali and Karnataka families.'}
                </p>
              </div>
            </div>
          </div>

          {/* Right Card: Astrologer Quote & Contact */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#2D0910] via-[#23060B] to-[#1A0306] border-2 border-[#D4AF37]/45 rounded-2xl p-7 shadow-2xl relative">
            <Quote className="w-10 h-10 text-amber-500/20 absolute top-6 right-6" />
            <div className="space-y-4">
              <span className="text-xs font-serif text-amber-300/90 tracking-widest uppercase block">
                {lang === 'kn' ? 'ಗುರೂಜಿಯವರ ಸಂದೇಶ' : 'Guruji’s Sacred Message'}
              </span>

              <p className="text-sm sm:text-base text-neutral-200 italic leading-relaxed">
                {lang === 'kn'
                  ? '“ಜೀವನದಲ್ಲಿ ಬರುವ ಕಷ್ಟಗಳು ಕರ್ಮದ ಫಲವಿರಬಹುದು, ಆದರೆ ಅವುಗಳನ್ನು ನಿವಾರಿಸಿಕೊಂಡು ನೆಮ್ಮದಿಯ ಜೀವನ ನಡೆಸಲು ಭಗವಂತನು ಶಾಸ್ತ್ರಗಳ ಮೂಲಕ ಪರಿಹಾರವನ್ನು ಕರುಣಿಸಿದ್ದಾನೆ. ನಂಬಿಕೆಯಿಂದ ಬಂದವರಿಗೆ ದಾರಿ ಎಂದಿಗೂ ಮುಚ್ಚುವುದಿಲ್ಲ.”'
                  : '“The tribulations we face may arise from karmic cycles, yet the Divine has bestowed sacred scriptures as a lighthouse of remedies. For the devoted heart, a path to peace is always revealed.”'}
              </p>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <h4 className="font-cinzel text-base font-bold text-white">
                    {t.astrologerName}
                  </h4>
                  <p className="text-xs text-amber-400/90 font-medium">
                    {lang === 'kn' ? 'ಜ್ಯೋತಿಷ್ಯ & ವಾಸ್ತು ತಜ್ಞರು · ಮಳಲಿ' : 'Vedic Astrologer · Malali (PIN: 577515)'}
                  </p>
                </div>
                <div className="flex gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Reviews / Testimonials Section */}
        <div className="pt-10 border-t border-white/10 mb-16">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
              <MessageSquare className="w-4 h-4" />
              <span>{t.testimonialsTitle}</span>
            </div>
            <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-white">
              {lang === 'kn' ? 'ಭಕ್ತಾದಿಗಳ ವಿಮರ್ಶೆಗಳು ಮತ್ತು ಸತ್ಯಾನುಭವಗಳು' : 'Devotee Reviews & True Experiences'}
            </h3>
            <p className="text-xs sm:text-sm text-neutral-300">
              {t.testimonialsSub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((item) => {
              const reviewName = lang === 'kn' ? (item.kannadaName || item.name) : item.name;
              const reviewPlace = lang === 'kn' ? (item.kannadaPlace || item.place) : item.place;
              const reviewService = lang === 'kn' ? (item.kannadaService || item.service || 'ಜ್ಯೋತಿಷ್ಯ ಸಮಾಲೋಚನೆ') : (item.service || 'Astrology Consultation');
              const reviewQuote = lang === 'kn' ? (item.kannadaQuote || item.quote) : item.quote;

              return (
                <div
                  key={item.id}
                  className="p-6 rounded-2xl bg-[#26070C] border border-[#D4AF37]/30 flex flex-col justify-between shadow-lg hover:border-amber-400/50 transition-all hover:-translate-y-1"
                >
                  <div className="space-y-3">
                    <div className="flex text-amber-400 gap-1">
                      {[...Array(item.rating || 5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed italic">
                      &ldquo;{reviewQuote}&rdquo;
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-white text-xs block">{reviewName}</span>
                      <span className="text-[11px] text-neutral-400">{reviewPlace}</span>
                    </div>
                    <span className="text-[10px] text-amber-300 font-medium bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
                      {reviewService}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* FAQs */}
        <div className="pt-6 border-t border-white/10">
          <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
            <h3 className="font-cinzel text-2xl font-bold text-white">
              {t.faqTitle}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
            {FAQS.map((faq, i) => (
              <div key={i} className="p-5 rounded-xl bg-[#24060B] border border-white/10 space-y-2">
                <h4 className="text-sm font-bold text-amber-200">
                  {lang === 'kn' ? (faq.kannadaQuestion || faq.question) : faq.question}
                </h4>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  {lang === 'kn' ? (faq.kannadaAnswer || faq.answer) : faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
