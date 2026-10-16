import React, { useState } from 'react';
import { calculateAaya } from '../utils/aayaCalculator';
import { AayaResult, Language } from '../types';
import { Compass, CheckCircle2, AlertTriangle, Phone, RefreshCw, Building2 } from 'lucide-react';
import { ASTROLOGER_INFO } from '../data/servicesData';
import { TRANSLATIONS } from '../data/translations';

interface AayaCalculatorProps {
  lang?: Language;
}

export const AayaCalculator: React.FC<AayaCalculatorProps> = ({ lang = 'kn' }) => {
  const t = TRANSLATIONS[lang];
  const [length, setLength] = useState<number>(30);
  const [width, setWidth] = useState<number>(20);
  const [unit, setUnit] = useState<'feet' | 'hasta'>('feet');
  const [result, setResult] = useState<AayaResult>(() => calculateAaya(30, 20));

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setResult(calculateAaya(length, width));
  };

  const handleQuickPreset = (l: number, w: number) => {
    setLength(l);
    setWidth(w);
    setResult(calculateAaya(l, w));
  };

  return (
    <section id="aaya-calculator" className="py-16 bg-[#170305] text-neutral-100 border-t border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-amber-400 font-semibold">
            <Compass className="w-4 h-4 text-amber-400" />
            <span>{t.sacredInvocation} · {t.aayaSub}</span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl font-bold text-white tracking-tight">
            {t.aayaTitle}
          </h2>
          <p className="text-sm text-neutral-300">
            {t.aayaDesc}
          </p>
        </div>

        {/* 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Inputs */}
          <div className="lg:col-span-5 bg-[#23060A] border border-[#D4AF37]/30 rounded-2xl p-4 sm:p-7 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
                <h3 className="font-cinzel text-lg font-bold text-amber-200">
                  {t.enterDim}
                </h3>
                <div className="flex items-center p-1 bg-black/30 rounded-lg text-xs">
                  <button
                    type="button"
                    onClick={() => setUnit('feet')}
                    className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                      unit === 'feet' ? 'bg-amber-600 text-white' : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    {t.feet}
                  </button>
                  <button
                    type="button"
                    onClick={() => setUnit('hasta')}
                    className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                      unit === 'hasta' ? 'bg-amber-600 text-white' : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    {t.hasta}
                  </button>
                </div>
              </div>

              <form onSubmit={handleCalculate} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-amber-300 uppercase tracking-wider mb-1.5">
                    {t.lengthLabel} ({unit === 'feet' ? (lang === 'kn' ? 'ಅಡಿ' : 'Feet') : (lang === 'kn' ? 'ಹಸ್ತ' : 'Hasta')})
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={500}
                    value={length}
                    onChange={(e) => setLength(Number(e.target.value))}
                    className="w-full px-4 py-2.5 bg-[#120204] border border-[#D4AF37]/40 rounded-xl text-white font-mono text-base focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-amber-300 uppercase tracking-wider mb-1.5">
                    {t.widthLabel} ({unit === 'feet' ? (lang === 'kn' ? 'ಅಡಿ' : 'Feet') : (lang === 'kn' ? 'ಹಸ್ತ' : 'Hasta')})
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={500}
                    value={width}
                    onChange={(e) => setWidth(Number(e.target.value))}
                    className="w-full px-4 py-2.5 bg-[#120204] border border-[#D4AF37]/40 rounded-xl text-white font-mono text-base focus:outline-none focus:border-amber-400"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-4 rounded-xl font-bold text-white bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 shadow-lg shadow-amber-950/50 transition-all flex items-center justify-center gap-2 text-sm"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>{t.calcBtn}</span>
                </button>
              </form>

              {/* Popular Dimensions Presets */}
              <div className="mt-6 pt-5 border-t border-white/10">
                <span className="text-[11px] text-neutral-400 block mb-2 font-medium">
                  {t.popularPresets}
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { l: 20, w: 30, label: '20 × 30' },
                    { l: 30, w: 40, label: '30 × 40' },
                    { l: 30, w: 50, label: '30 × 50' },
                    { l: 40, w: 60, label: '40 × 60' },
                    { l: 50, w: 80, label: '50 × 80' },
                    { l: 15, w: 25, label: '15 × 25' }
                  ].map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => handleQuickPreset(preset.l, preset.w)}
                      className="py-1.5 px-2 text-xs rounded-lg bg-black/40 border border-white/10 hover:border-amber-400/50 hover:text-amber-300 text-neutral-300 transition-colors font-mono"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-white/5 text-[11px] text-neutral-400 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{t.vastuFootnote}</span>
            </div>
          </div>

          {/* Result Card */}
          <div className="lg:col-span-7 bg-[#23060A] border-2 border-[#D4AF37]/50 rounded-2xl p-4 sm:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden">
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#D4AF37]/25 gap-2">
                <div>
                  <span className="text-xs uppercase tracking-wider text-amber-400 font-semibold block">
                    {t.aayaResultTitle}
                  </span>
                  <h3 className="font-cinzel text-2xl font-bold text-white flex items-center gap-3">
                    <span>{lang === 'kn' ? result.aayaKannada : result.aayaName}</span>
                    <span
                      className={`text-xs px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                        result.nature === 'Auspicious'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                          : result.nature === 'Inauspicious'
                          ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                          : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      }`}
                    >
                      {lang === 'kn'
                        ? result.nature === 'Auspicious'
                          ? 'ಶುಭ ಆಯ'
                          : result.nature === 'Inauspicious'
                          ? 'ಅಶುಭ ಆಯ'
                          : 'ಮಧ್ಯಮ ಆಯ'
                        : result.nature}
                    </span>
                  </h3>
                </div>

                <div className="text-right sm:text-right">
                  <span className="text-xs text-neutral-400 block">{t.totalArea}</span>
                  <span className="font-mono text-lg font-bold text-amber-300">
                    {result.area} {unit === 'feet' ? (lang === 'kn' ? 'ಚದರ ಅಡಿ' : 'Sq.Ft') : (lang === 'kn' ? 'ಚದರ ಹಸ್ತ' : 'Sq.Hasta')}
                  </span>
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-black/40 border border-white/5">
                  <span className="text-[11px] text-neutral-400 uppercase tracking-wider block font-semibold">
                    {t.deity}
                  </span>
                  <span className="font-bold text-amber-200 text-sm">{result.deity}</span>
                </div>

                <div className="p-3 rounded-xl bg-black/40 border border-white/5">
                  <span className="text-[11px] text-neutral-400 uppercase tracking-wider block font-semibold">
                    {t.incomeAaya}
                  </span>
                  <span className="font-mono font-bold text-emerald-400 text-sm">
                    {result.incomeRatio} / 8
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-black/40 border border-white/5 col-span-2 sm:col-span-1">
                  <span className="text-[11px] text-neutral-400 uppercase tracking-wider block font-semibold">
                    {t.expenseVyaya}
                  </span>
                  <span className="font-mono font-bold text-amber-300 text-sm">
                    {result.expenditureRatio} / 8
                  </span>
                </div>
              </div>

              {/* Impact / Benefits */}
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-wider text-amber-400 font-bold block">
                  {t.aayaImpact}
                </span>
                <p className="text-sm text-neutral-200 leading-relaxed bg-[#190306] p-4 rounded-xl border border-white/5">
                  {lang === 'kn' ? (result.kannadaBenefits || result.benefits) : result.benefits}
                </p>
              </div>

              {/* Guruji's Advice */}
              <div
                className={`p-4 rounded-xl border flex items-start gap-3 ${
                  result.nature === 'Auspicious'
                    ? 'bg-emerald-950/30 border-emerald-600/40 text-emerald-100'
                    : 'bg-amber-950/30 border-amber-600/40 text-amber-100'
                }`}
              >
                {result.nature === 'Auspicious' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                )}
                <div>
                  <span className="text-xs font-bold block mb-0.5">
                    {t.gurujiAdvice}
                  </span>
                  <p className="text-xs sm:text-sm leading-relaxed text-neutral-200">
                    {lang === 'kn' ? (result.kannadaRecommendation || result.recommendation) : result.recommendation}
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Vastu Call CTA */}
            <div className="pt-6 border-t border-[#D4AF37]/20 flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
              <span className="text-xs text-neutral-300">
                {lang === 'kn'
                  ? 'ನಿವೇಶನದ ನಿಖರ ಆಯ ಗಣನೆಗಾಗಿ ಗುರುಗಳನ್ನು ಸಂಪರ್ಕಿಸಿ:'
                  : 'Contact Guruji for precision Vastu Aaya floor calculations:'}
              </span>
              <a
                href={`tel:${ASTROLOGER_INFO.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-bold text-white bg-amber-600 hover:bg-amber-500 shadow text-xs sm:text-sm w-full sm:w-auto text-center"
              >
                <Phone className="w-4 h-4" />
                <span>{t.vastuCallBtn}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
