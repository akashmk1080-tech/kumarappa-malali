import React, { useState } from 'react';
import {
  Phone,
  MapPin,
  ExternalLink,
  MessageCircle,
  Calendar,
  Clock,
  Sparkles,
  Send,
  CheckCircle2,
  Navigation
} from 'lucide-react';
import { ASTROLOGER_INFO, SERVICES_LIST } from '../data/servicesData';
import { TRANSLATIONS } from '../data/translations';
import { ConsultationFormData, Language } from '../types';
import { saveNewInquiry } from '../utils/photoStorage';

interface LocationContactSectionProps {
  lang?: Language;
  selectedServicePreFill?: string;
}

export const LocationContactSection: React.FC<LocationContactSectionProps> = ({
  lang = 'kn',
  selectedServicePreFill
}) => {
  const t = TRANSLATIONS[lang];

  const [formData, setFormData] = useState<ConsultationFormData>({
    fullName: '',
    phoneNumber: '',
    city: '',
    serviceType: selectedServicePreFill || (lang === 'kn' ? SERVICES_LIST[0].kannadaTitle : SERVICES_LIST[0].title),
    dateOfBirth: '',
    timeOfBirth: '',
    timePeriod: 'AM',
    placeOfBirth: '',
    notes: ''
  });

  const [submitted, setSubmitted] = useState<boolean>(false);
  const [formError, setFormError] = useState<string>('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handlePeriodToggle = (period: 'AM' | 'PM') => {
    setFormData((prev) => ({
      ...prev,
      timePeriod: period
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!formData.fullName.trim()) {
      setFormError(lang === 'kn' ? 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.' : 'Please enter your full name.');
      return;
    }

    if (!formData.phoneNumber.trim() || formData.phoneNumber.length < 10) {
      setFormError(
        lang === 'kn'
          ? 'ದಯವಿಟ್ಟು ಸರಿಯಾದ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.'
          : 'Please enter a valid 10-digit mobile number.'
      );
      return;
    }

    // Save to inquiries store for Admin Portal
    saveNewInquiry({
      fullName: formData.fullName,
      phoneNumber: formData.phoneNumber,
      city: formData.city,
      serviceType: formData.serviceType,
      dateOfBirth: formData.dateOfBirth,
      timeOfBirth: formData.timeOfBirth,
      timePeriod: formData.timePeriod || 'AM',
      placeOfBirth: formData.placeOfBirth,
      notes: formData.notes
    });

    setSubmitted(true);

    // Format WhatsApp message in appropriate language
    const timeFormatted = formData.timeOfBirth
      ? `${formData.timeOfBirth} ${formData.timePeriod || 'AM'}`
      : '';

    const msg =
      lang === 'kn'
        ? `*ಜ್ಯೋತಿಷ್ಯ ಸಮಾಲೋಚನೆ ವಿನಂತಿ*%0A*ಹೆಸರು:* ${formData.fullName}%0A*ಮೊಬೈಲ್:* ${
            formData.phoneNumber
          }%0A*ಊರು:* ${formData.city || 'ಮಳಲಿ'}%0A*ಸೇವೆ:* ${formData.serviceType}%0A${
            formData.dateOfBirth ? `*ಜನ್ಮ ದಿನಾಂಕ:* ${formData.dateOfBirth}%0A` : ''
          }${timeFormatted ? `*ಜನ್ಮ ಸಮಯ:* ${timeFormatted}%0A` : ''}${
            formData.placeOfBirth ? `*ಜನಿಸಿದ ಸ್ಥಳ:* ${formData.placeOfBirth}%0A` : ''
          }${formData.notes ? `*ಸಮಸ್ಯೆ:* ${formData.notes}` : ''}`
        : `*Astrology Consultation Request*%0A*Name:* ${formData.fullName}%0A*Phone:* ${
            formData.phoneNumber
          }%0A*City:* ${formData.city || 'Malali'}%0A*Service:* ${formData.serviceType}%0A${
            formData.dateOfBirth ? `*Date of Birth:* ${formData.dateOfBirth}%0A` : ''
          }${timeFormatted ? `*Birth Time:* ${timeFormatted}%0A` : ''}${
            formData.placeOfBirth ? `*Place of Birth:* ${formData.placeOfBirth}%0A` : ''
          }${formData.notes ? `*Query/Notes:* ${formData.notes}` : ''}`;

    const whatsappUrl = `https://wa.me/91${ASTROLOGER_INFO.phoneRaw}?text=${msg}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact-location"
      className="py-16 md:py-24 bg-gradient-to-b from-[#1C0407] via-[#24060B] to-[#170305] text-neutral-100 relative"
    >
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Inviting Welcome Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-[#3A0A12] via-[#480E17] to-[#3A0A12] border-2 border-[#D4AF37]/50 p-4 sm:p-7 md:p-10 mb-10 sm:mb-14 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-3 sm:space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-amber-300 uppercase">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
              <span className="truncate">{t.sacredInvocation} · {t.locationWelcomeSub}</span>
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
            </div>

            <h2 className="font-cinzel text-xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              {t.locationWelcome}
            </h2>

            <p className="text-xs sm:text-base text-neutral-200 leading-relaxed max-w-3xl mx-auto">
              {lang === 'kn'
                ? `${ASTROLOGER_INFO.welcomeNote} ಮಳಲಿ ಗ್ರಾಮದಲ್ಲಿರುವ ಶಾಂತಿಯುತ ಕೇಂದ್ರಕ್ಕೆ ಬಂದು ಖುದ್ದಾಗಿ ಹಸ್ತ ಪರೀಕ್ಷೆ, ಜಾತಕ ಮ್ಯಾಚಿಂಗ್ ಹಾಗೂ ಮನೆ ನಕ್ಷೆಯ ಆಯ ಗಣನೆ ಮಾಡಿಸಿಕೊಳ್ಳಬಹುದು. ದೂರದ ಊರುಗಳಿಂದ ಬರಲು ಸಾಧ್ಯವಾಗದಿದ್ದರೆ ಫೋನ್ ಮೂಲಕವೂ ಸಮಗ್ರ ವಿವರ ಪಡೆಯಬಹುದು.`
                : 'Welcome to our sanctuary in Malali. You are invited to visit in person for palmistry readings, horoscope matching, and house Aaya floor planning, or call directly for comprehensive telephone consultations.'}
            </p>

            {/* Call Now & Google Maps Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full max-w-md mx-auto">
              <a
                href={`tel:${ASTROLOGER_INFO.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-3 sm:py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 shadow-xl shadow-amber-950/60 transition-all text-sm sm:text-base w-full sm:w-auto"
              >
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                <span>{t.callNow}: 8105429809</span>
              </a>

              <a
                href={ASTROLOGER_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl font-semibold text-amber-200 bg-white/5 hover:bg-white/10 border border-[#D4AF37]/50 hover:border-amber-400 transition-colors text-xs sm:text-base w-full sm:w-auto"
              >
                <Navigation className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 shrink-0" />
                <span>{t.openGoogleMaps}</span>
                <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-neutral-400 shrink-0" />
              </a>
            </div>
          </div>
        </div>

        {/* 2 Columns: Address & Map vs Consultation Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Address & Map (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-[#24060B] border border-[#D4AF37]/35 rounded-2xl p-4 sm:p-7 shadow-xl">
              <div className="flex items-center gap-3 pb-4 mb-4 border-b border-white/10">
                <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/30">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-amber-400 font-bold">
                    {t.officialLoc}
                  </span>
                  <h3 className="font-cinzel text-xl font-bold text-white">
                    {t.astrologerName}
                  </h3>
                  <p className="text-xs text-neutral-300">
                    {lang === 'kn' ? 'ಮಳಲಿ, ಅಂಚೆ ಸಂಖ್ಯೆ: 577515, ಕರ್ನಾಟಕ' : 'Malali, PIN: 577515, Karnataka'}
                  </p>
                </div>
              </div>

              {/* Address List */}
              <div className="space-y-3 text-xs sm:text-sm text-neutral-200 mb-6">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-amber-400 mt-1 shrink-0" />
                  <div>
                    <span className="font-semibold text-neutral-100 block">{t.completeAddressLabel}</span>
                    <span className="text-neutral-300">
                      {lang === 'kn'
                        ? 'ಜ್ಯೋತಿಷಿ ಕುಮಾರಪ್ಪ, ಮಳಲಿ ಗ್ರಾಮ, ಪೋಸ್ಟ್ ಕೋಡ್: 577515, ಕರ್ನಾಟಕ, ಭಾರತ.'
                        : 'Astrologer Kumarappa, Malali Village, Post Code: 577515, Karnataka, India.'}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-amber-400 mt-1 shrink-0" />
                  <div>
                    <span className="font-semibold text-neutral-100 block">{t.visitingHoursLabel}</span>
                    <span className="text-neutral-300">
                      {lang === 'kn' ? ASTROLOGER_INFO.kannadaTimings : ASTROLOGER_INFO.timings}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-amber-400 mt-1 shrink-0" />
                  <div>
                    <span className="font-semibold text-neutral-100 block">{t.directPhoneLabel}</span>
                    <a
                      href={`tel:${ASTROLOGER_INFO.phoneRaw}`}
                      className="text-amber-300 font-bold hover:underline"
                    >
                      +91 8105429809
                    </a>
                  </div>
                </div>
              </div>

              {/* Embedded Map */}
              <div className="rounded-xl overflow-hidden border border-[#D4AF37]/30 bg-[#160306]">
                <div className="p-3 bg-[#1B0407] border-b border-white/5 flex items-center justify-between">
                  <span className="text-xs font-semibold text-neutral-200 flex items-center gap-1.5">
                    <Navigation className="w-3.5 h-3.5 text-amber-400" />
                    <span>{lang === 'kn' ? 'ಮಳಲಿ (577515) ಲೊಕೇಶನ್ ಮ್ಯಾಪ್' : 'Malali (577515) Location Map'}</span>
                  </span>
                  <a
                    href={ASTROLOGER_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-amber-300 hover:text-white inline-flex items-center gap-1"
                  >
                    <span>{lang === 'kn' ? 'ದಾರಿ ನೋಡಿ' : 'Directions'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="relative aspect-video w-full">
                  <iframe
                    title="Astrologer Kumarappa Malali Location"
                    src="https://maps.google.com/maps?q=Malali+577515+Karnataka&t=&z=13&ie=UTF8&iwloc=&output=embed"
                    className="w-full h-full border-0 grayscale-[20%]"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Google Maps Button */}
              <div className="mt-4">
                <a
                  href={ASTROLOGER_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-white bg-gradient-to-r from-amber-700 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-500 transition-colors shadow text-sm"
                >
                  <MapPin className="w-4 h-4 text-amber-200" />
                  <span>{t.navigateBtn}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Consultation Form (6 cols) */}
          <div
            id="consultation-form"
            className="lg:col-span-6 bg-[#24060B] border border-[#D4AF37]/35 rounded-2xl p-4 sm:p-7 shadow-xl"
          >
            <div className="pb-4 mb-5 border-b border-white/10">
              <span className="text-xs uppercase tracking-wider text-amber-400 font-bold block mb-1">
                {lang === 'kn' ? 'ನೇರ ಸಂಪರ್ಕ ಫಾರ್ಮ್' : 'Direct Booking Form'}
              </span>
              <h3 className="font-cinzel text-xl font-bold text-white">
                {t.bookConsultationTitle}
              </h3>
              <p className="text-xs text-neutral-300 mt-1">
                {t.bookConsultationDesc}
              </p>
            </div>

            {submitted ? (
              <div className="p-6 rounded-xl bg-emerald-950/60 border border-emerald-600 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="font-cinzel text-lg font-bold text-white">
                  {lang === 'kn' ? 'ವಿನಂತಿ ಯಶಸ್ವಿಯಾಗಿ ತಲುಪಿದೆ!' : 'Consultation Request Sent!'}
                </h4>
                <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed">
                  {lang === 'kn'
                    ? `ಧನ್ಯವಾದಗಳು, ${formData.fullName}. ನಿಮ್ಮ ಜಾತಕ ಪರಿಶೀಲನಾ ವಿನಂತಿಯನ್ನು ಗುರೂಜಿಯವರ ಕಾರ್ಯಾಲಯಕ್ಕೆ ತಲುಪಿಸಲಾಗಿದೆ.`
                    : `Thank you, ${formData.fullName}. Your horoscope consultation request has been forwarded to Astrologer Kumarappa.`}
                </p>
                <div className="pt-2">
                  <a
                    href={`tel:${ASTROLOGER_INFO.phoneRaw}`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white bg-amber-600 hover:bg-amber-500 text-sm shadow"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{t.callNow} (+91 8105429809)</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs text-neutral-400 hover:text-white underline mt-3 block mx-auto"
                >
                  {lang === 'kn' ? 'ಮತ್ತೊಂದು ವಿನಂತಿ ಸಲ್ಲಿಸಲು ಇಲ್ಲಿ ಕ್ಲಿಕ್ ಮಾಡಿ' : 'Submit another inquiry'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
                {formError && (
                  <p className="p-3 text-xs text-rose-200 bg-rose-950/60 border border-rose-800 rounded-lg">
                    {formError}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-amber-300 uppercase tracking-wider mb-1">
                      {t.fullNameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      name="fullName"
                      placeholder={lang === 'kn' ? 'ನಿಮ್ಮ ಹೆಸರು' : 'Your Full Name'}
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 bg-[#170305] border border-white/10 rounded-xl text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-amber-300 uppercase tracking-wider mb-1">
                      {t.phoneLabel}
                    </label>
                    <input
                      type="tel"
                      required
                      name="phoneNumber"
                      placeholder={lang === 'kn' ? '10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ' : '10-digit mobile number'}
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 bg-[#170305] border border-white/10 rounded-xl text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-amber-300 uppercase tracking-wider mb-1">
                      {t.cityLabel}
                    </label>
                    <input
                      type="text"
                      name="city"
                      placeholder={lang === 'kn' ? 'ಉದಾ: ಮಳಲಿ, ದಾವಣಗೆರೆ, ಚನ್ನಗಿರಿ...' : 'e.g., Malali, Davangere...'}
                      value={formData.city}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 bg-[#170305] border border-white/10 rounded-xl text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-amber-300 uppercase tracking-wider mb-1">
                      {t.serviceLabel}
                    </label>
                    <select
                      name="serviceType"
                      value={formData.serviceType}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 bg-[#170305] border border-white/10 rounded-xl text-white focus:outline-none focus:border-amber-400"
                    >
                      {SERVICES_LIST.map((s) => (
                        <option
                          key={s.id}
                          value={lang === 'kn' ? s.kannadaTitle : s.title}
                          className="bg-[#170305]"
                        >
                          {lang === 'kn' ? `${s.kannadaTitle} (${s.title})` : s.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Optional Birth Details with Time and AM/PM Switcher */}
                <div className="p-3.5 rounded-xl bg-black/25 border border-white/5 space-y-3">
                  <div className="flex items-center gap-1.5 text-xs text-amber-300 font-semibold uppercase tracking-wider">
                    <Calendar className="w-3.5 h-3.5 text-amber-400" />
                    <span>{t.birthDetailsLabel}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {/* Date of Birth */}
                    <div>
                      <label className="block text-[11px] text-neutral-300 mb-1">{t.dobLabel}</label>
                      <input
                        type="date"
                        name="dateOfBirth"
                        value={formData.dateOfBirth}
                        onChange={handleChange}
                        className="w-full px-2.5 py-2 bg-[#170305] border border-white/10 rounded-lg text-white text-xs focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    {/* Time of Birth + AM/PM Switcher Option */}
                    <div>
                      <label className="block text-[11px] text-neutral-300 mb-1">
                        {t.tobLabel} &amp; {t.amPmLabel}
                      </label>
                      <div className="flex items-center gap-1.5 w-full">
                        <input
                          type="time"
                          name="timeOfBirth"
                          value={formData.timeOfBirth}
                          onChange={handleChange}
                          className="flex-1 min-w-0 px-2.5 py-2 bg-[#170305] border border-white/10 rounded-lg text-white text-xs focus:outline-none focus:border-amber-400"
                        />
                        {/* AM/PM Switcher */}
                        <div className="flex items-center p-0.5 bg-[#120204] border border-[#D4AF37]/50 rounded-lg shrink-0 shadow-inner">
                          <button
                            type="button"
                            onClick={() => handlePeriodToggle('AM')}
                            className={`px-2 py-1 text-xs font-bold rounded ${
                              formData.timePeriod === 'AM'
                                ? 'bg-amber-600 text-white shadow-sm ring-1 ring-amber-300'
                                : 'text-neutral-400 hover:text-white'
                            }`}
                          >
                            AM
                          </button>
                          <button
                            type="button"
                            onClick={() => handlePeriodToggle('PM')}
                            className={`px-2 py-1 text-xs font-bold rounded ${
                              formData.timePeriod === 'PM'
                                ? 'bg-amber-600 text-white shadow-sm ring-1 ring-amber-300'
                                : 'text-neutral-400 hover:text-white'
                            }`}
                          >
                            PM
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Place of Birth */}
                    <div>
                      <label className="block text-[11px] text-neutral-300 mb-1">{t.pobLabel}</label>
                      <input
                        type="text"
                        name="placeOfBirth"
                        placeholder={lang === 'kn' ? 'ಜಿಲ್ಲೆ / ತಾಲೂಕು' : 'District / Town'}
                        value={formData.placeOfBirth}
                        onChange={handleChange}
                        className="w-full px-2.5 py-2 bg-[#170305] border border-white/10 rounded-lg text-white text-xs focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>
                </div>

                {/* Query / Problem */}
                <div>
                  <label className="block text-xs font-semibold text-amber-300 uppercase tracking-wider mb-1">
                    {t.queryLabel}
                  </label>
                  <textarea
                    rows={3}
                    name="notes"
                    placeholder={
                      lang === 'kn'
                        ? 'ವಿವಾಹ ವಿಳಂಬ, ವಾಸ್ತು ಆಯ ಗಣನೆ, ವ್ಯಾಪಾರ ಅಥವಾ ಇತರೆ ಕಷ್ಟಗಳ ಬಗ್ಗೆ ಸಂಕ್ಷಿಪ್ತವಾಗಿ ತಿಳಿಸಿ...'
                        : 'Briefly mention marriage delay, Vastu Aaya floor plan, business or personal concerns...'
                    }
                    value={formData.notes}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2 bg-[#170305] border border-white/10 rounded-xl text-white focus:outline-none focus:border-amber-400 text-xs sm:text-sm"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-xl font-bold text-white bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 shadow-lg shadow-amber-950/60 transition-all flex items-center justify-center gap-2 text-sm sm:text-base"
                  >
                    <Send className="w-4 h-4" />
                    <span>{t.submitBtn}</span>
                  </button>
                  <p className="text-[11px] text-neutral-400 text-center mt-2">
                    {lang === 'kn' ? 'ಅಥವಾ ನೇರವಾಗಿ' : 'Or call directly'}{' '}
                    <span className="text-amber-300 font-bold">+91 8105429809</span>{' '}
                    {lang === 'kn' ? 'ಗೆ ಕರೆ ಮಾಡಿ.' : 'now.'}
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
