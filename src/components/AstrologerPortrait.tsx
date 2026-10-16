import React, { useState, useEffect } from 'react';
import { getSavedAstrologerPhoto } from '../utils/photoStorage';

import { Language } from '../types';

export const AstrologerPortrait: React.FC<{ altText?: string; lang?: Language }> = ({
  altText = 'Astrologer Kumarappa',
  lang = 'kn'
}) => {
  const [photo, setPhoto] = useState<string | null>(() => getSavedAstrologerPhoto());

  useEffect(() => {
    const handler = () => {
      setPhoto(getSavedAstrologerPhoto());
    };
    window.addEventListener('astrologer_photo_updated', handler);
    return () => window.removeEventListener('astrologer_photo_updated', handler);
  }, []);

  return (
    <div className="relative aspect-[4/5] sm:aspect-[3/4] w-full rounded-2xl overflow-hidden bg-[#180406] border border-[#D4AF37]/40 flex items-center justify-center shadow-2xl">
      {photo ? (
        <img
          src={photo}
          alt={altText}
          className="w-full h-full object-cover object-top"
        />
      ) : (
        /* Permanent Default Artwork reproducing the uploaded portrait (Astrologer Kumarappa in front of Golden Rasichakra) */
        <div className="relative w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-[#2B090F] via-[#1A0306] to-[#100204] overflow-hidden select-none">
          {/* Ambient Warm Golden Temple Glow */}
          <div className="absolute inset-0 bg-radial from-amber-500/20 via-transparent to-black pointer-events-none" />

          {/* Golden Rasichakra (Zodiac Wheel) Behind Astrologer */}
          <div className="absolute top-6 w-64 h-64 sm:w-72 sm:h-72 rounded-full border-2 border-[#D4AF37]/50 flex items-center justify-center shadow-[0_0_50px_rgba(245,158,11,0.25)]">
            {/* Outer Zodiac Ring */}
            <div className="absolute inset-1 rounded-full border border-amber-400/40 border-dashed" />
            <div className="absolute inset-4 rounded-full border border-amber-300/30" />
            
            {/* Golden Sun & Radiance */}
            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-amber-600 via-amber-300 to-amber-500 opacity-30 blur-sm" />
            
            {/* 12 Zodiac House Radial Spokes */}
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
              <div
                key={deg}
                className="absolute w-full h-[1px] bg-gradient-to-r from-transparent via-amber-400/30 to-transparent"
                style={{ transform: `rotate(${deg}deg)` }}
              />
            ))}

            {/* Glowing Golden Light Flares */}
            <div className="absolute -left-4 w-8 h-8 rounded-full bg-amber-400/30 blur-md" />
            <div className="absolute -right-4 w-8 h-8 rounded-full bg-amber-400/30 blur-md" />
          </div>

          {/* SVG Artwork: Astrologer Kumarappa Seated on Teak Throne with Vibhuti & White Silk */}
          <svg
            className="relative z-10 w-full h-full drop-shadow-[0_10px_25px_rgba(0,0,0,0.8)]"
            viewBox="0 0 320 420"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Royal Carved Wooden Chair Back (Simhasana) */}
            <path
              d="M70 140 C70 100 120 70 160 70 C200 70 250 100 250 140 L242 290 H78 Z"
              fill="#3A150D"
              stroke="#8B4513"
              strokeWidth="3"
            />
            {/* Chair Carving Highlights */}
            <circle cx="160" cy="85" r="10" fill="#D4AF37" opacity="0.8" />
            <path d="M80 120 Q160 95 240 120" stroke="#D4AF37" strokeWidth="2" opacity="0.6" />

            {/* Shoulders & White Silk Shirt */}
            <path
              d="M60 270 C60 205 105 180 160 180 C215 180 260 205 260 270 L275 380 H45 Z"
              fill="#F9FAFB"
            />
            {/* Collar & Buttons */}
            <path d="M125 180 L160 215 L195 180 L180 175 L160 195 L140 175 Z" fill="#E5E7EB" stroke="#D1D5DB" />
            <line x1="160" y1="215" x2="160" y2="340" stroke="#D1D5DB" strokeWidth="1.5" />
            <circle cx="160" cy="235" r="2.5" fill="#9CA3AF" />
            <circle cx="160" cy="265" r="2.5" fill="#9CA3AF" />
            <circle cx="160" cy="295" r="2.5" fill="#9CA3AF" />
            <circle cx="160" cy="325" r="2.5" fill="#9CA3AF" />

            {/* Traditional White Dhoti with Golden Zari Border (Kasavu) */}
            <path d="M70 340 L160 365 L250 340 L260 420 H60 Z" fill="#FFFFFF" />
            <line x1="160" y1="340" x2="160" y2="420" stroke="#D4AF37" strokeWidth="4" />
            <line x1="163" y1="340" x2="163" y2="420" stroke="#B45309" strokeWidth="1" />

            {/* Astrologer Head & Face */}
            <path
              d="M122 135 C122 98 138 78 160 78 C182 78 198 98 198 135 C198 168 184 186 160 186 C136 186 122 168 122 135 Z"
              fill="#523226"
            />
            {/* Black Hair */}
            <path
              d="M118 125 C118 90 134 72 160 72 C186 72 202 90 202 125 C198 100 188 84 160 84 C132 84 122 100 118 125 Z"
              fill="#171717"
            />

            {/* Sacred White Vibhuti (Tripundra) on Forehead */}
            <path d="M144 98 H176" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M142 102 H178" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M145 106 H175" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
            {/* Red Kumkuma Tilak Dot in Center */}
            <circle cx="160" cy="111" r="2.5" fill="#DC2626" />

            {/* Eyes, Eyebrows & Dignified Expression */}
            <path d="M138 118 Q146 114 154 118" stroke="#171717" strokeWidth="2" strokeLinecap="round" />
            <path d="M166 118 Q174 114 182 118" stroke="#171717" strokeWidth="2" strokeLinecap="round" />
            <ellipse cx="146" cy="123" rx="4" ry="2.5" fill="#171717" />
            <ellipse cx="174" cy="123" rx="4" ry="2.5" fill="#171717" />
            {/* Mustache */}
            <path
              d="M142 148 C148 143 158 144 160 148 C162 144 172 143 178 148 C172 153 162 150 160 152 C158 150 148 153 142 148 Z"
              fill="#171717"
            />
            {/* Lips */}
            <path d="M152 156 Q160 158 168 156" stroke="#371E15" strokeWidth="1.5" strokeLinecap="round" />

            {/* Arms Resting Dignified on Throne Armrests */}
            <path d="M60 260 L50 330 L75 350 L85 280 Z" fill="#F9FAFB" />
            <path d="M260 260 L270 330 L245 350 L235 280 Z" fill="#F9FAFB" />
            <circle cx="58" cy="345" r="9" fill="#523226" />
            <circle cx="262" cy="345" r="9" fill="#523226" />

            {/* Table in Front with Sacred Astrological Scriptures */}
            <rect x="70" y="380" width="180" height="40" fill="#2E110A" stroke="#5C2517" strokeWidth="2" rx="4" />
            {/* Ancient Palm Leaf Manuscript Book with Sacred Cover */}
            <rect x="100" y="372" width="70" height="15" fill="#FDE68A" stroke="#B45309" strokeWidth="1.5" rx="2" />
            <line x1="105" y1="379" x2="165" y2="379" stroke="#92400E" strokeWidth="1" strokeDasharray="3 2" />
            {/* Brass Kalasha / Oil Lamp */}
            <path d="M195 380 L198 368 H208 L211 380 Z" fill="#F59E0B" stroke="#B45309" />
            <circle cx="203" cy="365" r="2.5" fill="#EF4444" />
          </svg>

          {/* Lower Nameplate */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#140305] via-[#140305]/90 to-transparent p-4 text-center z-20">
            <p className="text-sm font-cinzel font-bold text-amber-200">
              {lang === 'kn' ? 'ಜ್ಯೋತಿಷಿ ಕುಮಾರಪ್ಪ' : 'Astrologer Kumarappa'}
            </p>
            <p className="text-[11px] text-amber-400/90 font-medium">
              {lang === 'kn' ? 'ವೈದಿಕ ಜ್ಯೋತಿಷ್ಯ · ಮಳಲಿ (577515)' : 'Vedic Astrologer · Malali (577515)'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
