export interface DayPanchanga {
  dayName: string;
  kannadaDay: string;
  rulingPlanet: string;
  rahuKaala: string;
  gulikaKaala: string;
  yamaganda: string;
  abhijitMuhurat: string;
  auspiciousNature: string;
}

const WEEKDAY_DATA: DayPanchanga[] = [
  {
    dayName: 'Sunday (Bhanuvara)',
    kannadaDay: 'ಭಾನುವಾರ',
    rulingPlanet: 'Surya (Sun)',
    rahuKaala: '04:30 PM – 06:00 PM',
    gulikaKaala: '03:00 PM – 04:30 PM',
    yamaganda: '12:00 PM – 01:30 PM',
    abhijitMuhurat: '11:50 AM – 12:40 PM',
    auspiciousNature: 'Ideal for honoring Surya, reciting Aditya Hridaya, and leadership initiatives.'
  },
  {
    dayName: 'Monday (Somavara)',
    kannadaDay: 'ಸೋಮವಾರ',
    rulingPlanet: 'Chandra (Moon)',
    rahuKaala: '07:30 AM – 09:00 AM',
    gulikaKaala: '01:30 PM – 03:00 PM',
    yamaganda: '10:30 AM – 12:00 PM',
    abhijitMuhurat: '11:50 AM – 12:40 PM',
    auspiciousNature: 'Auspicious for Lord Shiva worship, water rituals, emotional healing, and purchasing metals.'
  },
  {
    dayName: 'Tuesday (Mangalavara)',
    kannadaDay: 'ಮಂಗಳವಾರ',
    rulingPlanet: 'Kuja / Mangala (Mars)',
    rahuKaala: '03:00 PM – 04:30 PM',
    gulikaKaala: '12:00 PM – 01:30 PM',
    yamaganda: '09:00 AM – 10:30 AM',
    abhijitMuhurat: '11:50 AM – 12:40 PM',
    auspiciousNature: 'Favorable for Subramanya Swamy worship, Kuja dosha parihara, land matters, and building.'
  },
  {
    dayName: 'Wednesday (Budhavara)',
    kannadaDay: 'ಬುಧವಾರ',
    rulingPlanet: 'Budha (Mercury)',
    rahuKaala: '12:00 PM – 01:30 PM',
    gulikaKaala: '10:30 AM – 12:00 PM',
    yamaganda: '07:30 AM – 09:00 AM',
    abhijitMuhurat: '11:50 AM – 12:40 PM',
    auspiciousNature: 'Highly auspicious for education, commercial trade, accounting, intellect, and numerology remedies.'
  },
  {
    dayName: 'Thursday (Guruvara)',
    kannadaDay: 'ಗುರುವಾರ',
    rulingPlanet: 'Brihaspati (Jupiter)',
    rahuKaala: '01:30 PM – 03:00 PM',
    gulikaKaala: '09:00 AM – 10:30 AM',
    yamaganda: '06:00 AM – 07:30 AM',
    abhijitMuhurat: '11:50 AM – 12:40 PM',
    auspiciousNature: 'Supreme day for Guru Darshana, initiating spiritual sadhana, marriage alliances, and gold buying.'
  },
  {
    dayName: 'Friday (Shukravara)',
    kannadaDay: 'ಶುಕ್ರವಾರ',
    rulingPlanet: 'Shukra (Venus)',
    rahuKaala: '10:30 AM – 12:00 PM',
    gulikaKaala: '07:30 AM – 09:00 AM',
    yamaganda: '03:00 PM – 04:30 PM',
    abhijitMuhurat: '11:50 AM – 12:40 PM',
    auspiciousNature: 'Blessed for Devi Mahalakshmi puja, artistic pursuits, family celebrations, and Griha Pravesha.'
  },
  {
    dayName: 'Saturday (Shanivara)',
    kannadaDay: 'ಶನಿವಾರ',
    rulingPlanet: 'Shani (Saturn)',
    rahuKaala: '09:00 AM – 10:30 AM',
    gulikaKaala: '06:00 AM – 07:30 AM',
    yamaganda: '01:30 PM – 03:00 PM',
    abhijitMuhurat: '11:50 AM – 12:40 PM',
    auspiciousNature: 'Dedicated to Lord Hanuman & Shani Bhagavan, oil charity, karma cleansing, and ancestral prayers.'
  }
];

export function getTodayPanchanga(): DayPanchanga {
  const dayIndex = new Date().getDay();
  return WEEKDAY_DATA[dayIndex];
}
