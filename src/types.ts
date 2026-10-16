export interface ServiceItem {
  id: string;
  title: string;
  kannadaTitle: string;
  tagline: string;
  kannadaTagline: string;
  description: string;
  kannadaDescription: string;
  keyPoints: string[];
  kannadaKeyPoints: string[];
  scripturalBasis: string;
  kannadaScripturalBasis: string;
  iconType: 'palmistry' | 'numerology' | 'dosha' | 'aaya' | 'resolution';
}

export type Language = 'kn' | 'en';

export interface ReviewItem {
  id: string;
  name: string;
  kannadaName?: string;
  place: string;
  kannadaPlace?: string;
  service?: string;
  kannadaService?: string;
  quote: string;
  kannadaQuote?: string;
  rating: number;
  createdAt?: string;
}

export interface ConsultationFormData {
  fullName: string;
  phoneNumber: string;
  city: string;
  serviceType: string;
  dateOfBirth?: string;
  timeOfBirth?: string;
  timePeriod?: 'AM' | 'PM';
  placeOfBirth?: string;
  notes: string;
}

export interface AayaResult {
  length: number;
  width: number;
  area: number;
  aayaNumber: number;
  aayaName: string;
  aayaKannada: string;
  nature: 'Auspicious' | 'Inauspicious' | 'Neutral';
  deity: string;
  benefits: string;
  kannadaBenefits?: string;
  incomeRatio: number;
  expenditureRatio: number;
  recommendation: string;
  kannadaRecommendation?: string;
}
