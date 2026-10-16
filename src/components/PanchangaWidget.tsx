import React from 'react';
import { getTodayPanchanga } from '../utils/panchanga';
import { Clock, Sun, ShieldAlert, Sparkles, CheckCircle2 } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';
import { Language } from '../types';

interface PanchangaWidgetProps {
  lang?: Language;
}

export const PanchangaWidget: React.FC<PanchangaWidgetProps> = ({ lang = 'kn' }) => {
  const t = TRANSLATIONS[lang];
  const panchanga = getTodayPanchanga();

  const todayFormatted = new Date().toLocaleDateString(lang === 'kn' ? 'kn-IN-u-nu-latn' : 'en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <section id="panchanga" className="py-14 bg-[#1B0407] text-neutral-100 border-t border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-amber-400 uppercase">
              <Sun className="w-4 h-4 text-amber-400" />
              <span>{t.sacredInvocation} · {t.panchangaSub}</span>
            </div>
            <h2 className="font-cinzel text-2xl sm:text-3xl font-bold text-white mt-1">
              {t.panchangaTitle}
            </h2>
            <p className="text-xs sm:text-sm text-neutral-300">
              {todayFormatted} · {lang === 'kn' ? panchanga.kannadaDay : panchanga.dayName}{' '}
              ({lang === 'kn' ? 'ಗ್ರಹಾಧಿಪತಿ:' : 'Day Ruler:'} {panchanga.rulingPlanet})
            </p>
          </div>

          <div className="text-xs text-amber-300/90 bg-amber-500/10 border border-amber-500/30 px-3.5 py-2 rounded-xl flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{t.panchangaAuspiciousTip}</span>
          </div>
        </div>

        {/* 4 Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Rahu Kaala */}
          <div className="p-4 rounded-xl bg-[#26070C] border border-rose-900/40 relative overflow-hidden">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs uppercase tracking-wider text-rose-400 font-bold">{t.rahuKaalaLabel}</span>
              <ShieldAlert className="w-4 h-4 text-rose-400" />
            </div>
            <div className="text-lg font-bold text-white tabular-nums">{panchanga.rahuKaala}</div>
            <p className="text-[11px] text-neutral-400 mt-1">{t.rahuKaalaTip}</p>
          </div>

          {/* Yamaganda */}
          <div className="p-4 rounded-xl bg-[#26070C] border border-amber-900/40 relative overflow-hidden">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs uppercase tracking-wider text-amber-400 font-bold">{t.yamagandaLabel}</span>
              <Clock className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-lg font-bold text-white tabular-nums">{panchanga.yamaganda}</div>
            <p className="text-[11px] text-neutral-400 mt-1">{t.yamagandaTip}</p>
          </div>

          {/* Gulika Kaala */}
          <div className="p-4 rounded-xl bg-[#26070C] border border-amber-500/30 relative overflow-hidden">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs uppercase tracking-wider text-amber-300 font-bold">{t.gulikaLabel}</span>
              <Sun className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-lg font-bold text-white tabular-nums">{panchanga.gulikaKaala}</div>
            <p className="text-[11px] text-neutral-400 mt-1">{t.gulikaTip}</p>
          </div>

          {/* Abhijit Muhurat */}
          <div className="p-4 rounded-xl bg-gradient-to-br from-[#2D0A10] to-[#1F0407] border-2 border-emerald-500/40 relative overflow-hidden">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs uppercase tracking-wider text-emerald-300 font-bold">{t.abhijitLabel}</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-lg font-bold text-emerald-200 tabular-nums">{panchanga.abhijitMuhurat}</div>
            <p className="text-[11px] text-emerald-300/80 mt-1">{t.abhijitTip}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
