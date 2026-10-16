import { AayaResult } from '../types';

export const ASHTA_AAYAS: Record<
  number,
  {
    name: string;
    kannada: string;
    nature: 'Auspicious' | 'Inauspicious' | 'Neutral';
    deity: string;
    kannadaDeity: string;
    direction: string;
    kannadaDirection: string;
    benefits: string;
    kannadaBenefits: string;
  }
> = {
  1: {
    name: 'Dhwaja Aaya (Flag / Indra)',
    kannada: 'ಧ್ವಜ ಆಯ (ಅತ್ಯಂತ ಶ್ರೇಷ್ಠ)',
    nature: 'Auspicious',
    deity: 'Indra / Surya',
    kannadaDeity: 'ಇಂದ್ರ / ಸೂರ್ಯ',
    direction: 'East',
    kannadaDirection: 'ಪೂರ್ವ',
    benefits: 'Bestows spiritual growth, immense wealth, social respect, good children, and long-lasting family prosperity.',
    kannadaBenefits: 'ಆಧ್ಯಾತ್ಮಿಕ ಉನ್ನತಿ, ಅಖಂಡ ಧನಲಾಭ, ಸಮಾಜದಲ್ಲಿ ಗೌರವ-ಪ್ರತಿಷ್ಠೆ, ಸತ್ಸಂತಾನ ಪ್ರಾಪ್ತಿ ಹಾಗೂ ವಂಶಾಭಿವೃದ್ಧಿಯನ್ನು ತರುತ್ತದೆ.'
  },
  2: {
    name: 'Dhumra Aaya (Smoke / Agni)',
    kannada: 'ಧೂಮ್ರ ಆಯ (ಅಶುಭ)',
    nature: 'Inauspicious',
    deity: 'Agni',
    kannadaDeity: 'ಅಗ್ನಿ ದೇವ',
    direction: 'Southeast',
    kannadaDirection: 'ಆಗ್ನೇಯ',
    benefits: 'Often triggers unnecessary mental anxiety, digestive/health troubles, and frequent domestic misunderstandings.',
    kannadaBenefits: 'ಅನಗತ್ಯ ಮಾನಸಿಕ ಕಳವಳ, ಅನಾರೋಗ್ಯ ತೊಂದರೆಗಳು, ಅಗ್ನಿ ಭಯ ಹಾಗೂ ಮನೆಯಲ್ಲಿ ಸದಾ ಭಿನ್ನಾಭಿಪ್ರಾಯಗಳಿಗೆ ಕಾರಣವಾಗಬಹುದು.'
  },
  3: {
    name: 'Simha Aaya (Lion / Yama)',
    kannada: 'ಸಿಂಹ ಆಯ (ವಿಜಯ ಪ್ರದ)',
    nature: 'Auspicious',
    deity: 'Yama / Durga',
    kannadaDeity: 'ಯಮ / ದುರ್ಗಾ',
    direction: 'South',
    kannadaDirection: 'ದಕ್ಷಿಣ',
    benefits: 'Gives victory over adversaries, immense courage, administrative authority, fame, and protection from enemies.',
    kannadaBenefits: 'ಶತ್ರುಗಳ ಮೇಲೆ ವಿಜಯ, ಧೈರ್ಯ, ಆಡಳಿತ ಅಧಿಕಾರ, ಸಾರ್ವಜನಿಕ ಯಶಸ್ಸು ಹಾಗೂ ಕುಟುಂಬಕ್ಕೆ ರಕ್ಷಣೆ ಕರುಣಿಸುತ್ತದೆ.'
  },
  4: {
    name: 'Shwana Aaya (Dog / Nirruti)',
    kannada: 'ಶ್ವಾನ ಆಯ (ಅಶುಭ)',
    nature: 'Inauspicious',
    deity: 'Nirruti',
    kannadaDeity: 'ನಿರೃತಿ',
    direction: 'Southwest',
    kannadaDirection: 'ನೈಋತ್ಯ',
    benefits: 'May cause legal enmities, loss of concentration, unexpected expenditures, and distrust among relatives.',
    kannadaBenefits: 'ಕೋರ್ಟ್-ಕಚೇರಿ ವ್ಯಾಜ್ಯಗಳು, ಅನಿರೀಕ್ಷಿತ ಧನವ್ಯಯ, ಬಂಧು-ಮಿತ್ರರಲ್ಲಿ ಅಪನಂಬಿಕೆ ಹಾಗೂ ಅಶಾಂತಿಗೆ ಕಾರಣವಾಗಬಹುದು.'
  },
  5: {
    name: 'Vrishabha Aaya (Bull / Varuna)',
    kannada: 'ವೃಷಭ ಆಯ (ಶುಭ)',
    nature: 'Auspicious',
    deity: 'Varuna / Shiva',
    kannadaDeity: 'ವರುಣ / ಶಿವ',
    direction: 'West',
    kannadaDirection: 'ಪಶ್ಚಿಮ',
    benefits: 'Promotes continuous financial inflow, stable agricultural and commercial business gains, and strong health.',
    kannadaBenefits: 'ನಿರಂತರ ಧನಾಗಮನ, ಕೃಷಿ ಮತ್ತು ವ್ಯಾಪಾರದಲ್ಲಿ ಲಾಭ, ದೀರ್ಘಾಯುಷ್ಯ ಹಾಗೂ ಕುಟುಂಬದಲ್ಲಿ ಶಾಶ್ವತ ನೆಮ್ಮದಿ ನೆಲೆಸುತ್ತದೆ.'
  },
  6: {
    name: 'Khara Aaya (Donkey / Vayu)',
    kannada: 'ಖರ ಆಯ (ಅಶುಭ)',
    nature: 'Inauspicious',
    deity: 'Vayu',
    kannadaDeity: 'ವಾಯು ದೇವ',
    direction: 'Northwest',
    kannadaDirection: 'ವಾಯುವ್ಯ',
    benefits: 'Brings instability, frequent travels without gains, delays in important ventures, and restless mental energy.',
    kannadaBenefits: 'ಅಸ್ಥಿರತೆ, ನಿಷ್ಪ್ರಯೋಜಕ ಅಲೆದಾಟ, ಕೆಲಸಗಳಲ್ಲಿ ಪದೇ ಪದೇ ಅಡೆತಡೆ ಹಾಗೂ ಅಶಾಂತಿಗೆ ಕಾರಣವಾಗಬಹುದು.'
  },
  7: {
    name: 'Gaja Aaya (Elephant / Kubera)',
    kannada: 'ಗಜ ಆಯ (ರಾಜಯೋಗ್ಯ - ಶ್ರೇಷ್ಠ)',
    nature: 'Auspicious',
    deity: 'Kubera / Lakshmi',
    kannadaDeity: 'ಕುಬೇರ / ಲಕ್ಷ್ಮೀ',
    direction: 'North',
    kannadaDirection: 'ಉತ್ತರ',
    benefits: 'Regarded as royal and exceptionally auspicious. Bestows immense wealth, vehicles, real estate, and peace of mind.',
    kannadaBenefits: 'ರಾಜಯೋಗ್ಯವಾದ ಶ್ರೇಷ್ಠ ಆಯ. ಅಪಾರ ಸಂಪತ್ತು, ಭೂಮಿ-ವಾಹನ ಭಾಗ್ಯ, ಸರ್ವ ಸೌಭಾಗ್ಯ ಹಾಗೂ ಅಷ್ಟೈಶ್ವರ್ಯಗಳನ್ನು ದಯಪಾಲಿಸುತ್ತದೆ.'
  },
  8: {
    name: 'Kaka Aaya (Crow / Ishanya)',
    kannada: 'ಕಾಕ ಆಯ (ಅಶುಭ)',
    nature: 'Inauspicious',
    deity: 'Ishana / Shani',
    kannadaDeity: 'ಶನಿ / ಈಶಾನ',
    direction: 'Northeast',
    kannadaDirection: 'ಈಶಾನ್ಯ',
    benefits: 'Associated with grief, isolation, sudden losses, and distress. Strictly avoided for residential houses.',
    kannadaBenefits: 'ದುಃಖ, ದಾರಿದ್ರ್ಯ ಹಾಗೂ ಹಠಾತ್ ನಷ್ಟಗಳಿಗೆ ಕಾರಣವಾಗುವ ಆಯ. ವಾಸದ ಮನೆಗಳಿಗೆ ಇದನ್ನು ಸಂಪೂರ್ಣವಾಗಿ ತ್ಯಜಿಸಬೇಕು.'
  }
};

export function calculateAaya(length: number, width: number): AayaResult {
  const safeLength = Math.max(1, length);
  const safeWidth = Math.max(1, width);
  const area = Math.round(safeLength * safeWidth * 10) / 10;

  // Traditional Vedic Remainder formula: (Area * 9) % 8
  const rawYoni = Math.round((area * 9) % 8);
  const aayaNumber = rawYoni === 0 ? 8 : rawYoni;

  // Income (Aaya) vs Expenditure (Vyaya)
  const incomeVal = Math.round((area * 8) % 12) || 12;
  const vyayaVal = Math.round((area * 3) % 8) || 8;

  const aayaMeta = ASHTA_AAYAS[aayaNumber] || ASHTA_AAYAS[1];

  let recommendation = '';
  let kannadaRecommendation = '';

  if (aayaMeta.nature === 'Auspicious' && incomeVal > vyayaVal) {
    recommendation =
      'Highly Auspicious Configuration. Both the Aaya and Income-to-Expenditure ratio are favorable. Bring your full architectural blueprint to Astrologer Kumarappa for final entrance and room verification.';
    kannadaRecommendation =
      'ಅತ್ಯಂತ ಶುಭಕರವಾದ ಅಳತೆ. ಆಯ ಮತ್ತು ಆದಾಯ-ವೆಚ್ಚದ (ಆಯ > ವ್ಯಯ) ಅನುಪಾತ ಶ್ರೇಷ್ಠವಾಗಿದೆ. ಪಾಯ ಹಾಕುವ ಶುಭ ಮುಹೂರ್ತ ಮತ್ತು ಮುಖ್ಯ ದ್ವಾರದ ಅಂತಿಮ ನಿರ್ಧಾರಕ್ಕಾಗಿ ಜ್ಯೋತಿಷಿ ಕುಮಾರಪ್ಪನವರನ್ನು ಸಂಪರ್ಕಿಸಿ.';
  } else if (aayaMeta.nature === 'Auspicious' && incomeVal <= vyayaVal) {
    recommendation =
      'Good Aaya, but the expenditure ratio is high. Astrologer Kumarappa can suggest minor dimension adjustments (by a few inches) to flip the ratio in your financial favor.';
    kannadaRecommendation =
      'ಉತ್ತಮ ಆಯವಾಗಿದೆ, ಆದರೆ ವೆಚ್ಚದ ಪ್ರಮಾಣ ಆದಾಯಕ್ಕಿಂತ ಹೆಚ್ಚಾಗಿದೆ. ಕೇವಲ ಕೆಲವೇ ಇಂಚುಗಳ ಅಳತೆ ಸರಿಪಡಿಸಿ ಆದಾಯ ಹೆಚ್ಚುವಂತೆ ಮಾಡಲು ಗುರೂಜಿಯವರ ಸಲಹೆ ಪಡೆಯಿರಿ.';
  } else {
    recommendation =
      'Caution: This dimension lands in an inauspicious Aaya category. Before casting your foundation slab or starting construction, consult Astrologer Kumarappa to adjust the length or width to Dhwaja (1), Simha (3), or Gaja (7) Aaya.';
    kannadaRecommendation =
      'ಎಚ್ಚರಿಕೆ: ಈ ಅಳತೆಯು ಅಶುಭ ಆಯಕ್ಕೆ ಸೇರಿದೆ. ಮನೆ ಪಾಯ ಹಾಕುವ ಮುನ್ನ ಅಥವಾ ಕಾಮಗಾರಿ ಆರಂಭಿಸುವ ಮುನ್ನ ಉದ್ದ ಅಥವಾ ಅಗಲವನ್ನು ಧ್ವಜ (1), ಸಿಂಹ (3) ಅಥವಾ ಗಜ (7) ಆಯಕ್ಕೆ ಬದಲಾಯಿಸಲು ಜ್ಯೋತಿಷಿ ಕುಮಾರಪ್ಪನವರನ್ನು ಸಂಪರ್ಕಿಸಿ.';
  }

  return {
    length: safeLength,
    width: safeWidth,
    area,
    aayaNumber,
    aayaName: aayaMeta.name,
    aayaKannada: aayaMeta.kannada,
    nature: aayaMeta.nature,
    deity: aayaMeta.deity,
    benefits: aayaMeta.benefits,
    kannadaBenefits: aayaMeta.kannadaBenefits,
    incomeRatio: incomeVal,
    expenditureRatio: vyayaVal,
    recommendation,
    kannadaRecommendation
  };
}
