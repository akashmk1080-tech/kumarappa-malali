import { ReviewItem } from '../types';
import { supabase } from './supabaseClient';

const PHOTO_STORAGE_KEY = 'astrologer_kumarappa_custom_photo';
const INQUIRIES_STORAGE_KEY = 'astrologer_kumarappa_inquiries';
const REVIEWS_STORAGE_KEY = 'astrologer_kumarappa_reviews';
const ADMIN_AUTH_KEY = 'astrologer_admin_authenticated';
const ADMIN_PIN_KEY = 'astrologer_admin_pin';

export const DEFAULT_ADMIN_PIN = '1080';

// ---------------- PHOTO STORAGE & SUPABASE SYNC ----------------
export function getSavedAstrologerPhoto(): string | null {
  try {
    return localStorage.getItem(PHOTO_STORAGE_KEY);
  } catch {
    return null;
  }
}

export async function saveAstrologerPhoto(base64Data: string): Promise<boolean> {
  try {
    // 1. Save locally for instant rendering
    localStorage.setItem(PHOTO_STORAGE_KEY, base64Data);
    window.dispatchEvent(new Event('astrologer_photo_updated'));

    // 2. Persist to Supabase backend
    try {
      const { error } = await supabase.from('site_settings').upsert({
        key: 'admin_photo',
        value: base64Data,
        updated_at: new Date().toISOString()
      });
      if (error) {
        console.warn('Supabase site_settings save photo warning:', error.message);
      }
    } catch (sbErr) {
      console.warn('Could not sync photo to Supabase:', sbErr);
    }

    return true;
  } catch (err) {
    console.error('Failed to save photo to localStorage', err);
    return false;
  }
}

export async function removeSavedAstrologerPhoto(): Promise<void> {
  try {
    localStorage.removeItem(PHOTO_STORAGE_KEY);
    window.dispatchEvent(new Event('astrologer_photo_updated'));

    try {
      await supabase.from('site_settings').delete().eq('key', 'admin_photo');
    } catch (sbErr) {
      console.warn('Could not remove photo from Supabase:', sbErr);
    }
  } catch (err) {
    console.error('Failed to clear photo from localStorage', err);
  }
}

// ---------------- CLIENT INQUIRIES ----------------
export interface ClientInquiry {
  id: string;
  fullName: string;
  phoneNumber: string;
  city: string;
  serviceType: string;
  dateOfBirth?: string;
  timeOfBirth?: string;
  timePeriod?: 'AM' | 'PM';
  placeOfBirth?: string;
  notes: string;
  createdAt: string;
  status: 'New' | 'Contacted' | 'Completed';
}

const INITIAL_MOCK_INQUIRIES: ClientInquiry[] = [
  {
    id: 'inq-101',
    fullName: 'ಸುರೇಶ್ ಗೌಡ್ರು (Suresh Gowda)',
    phoneNumber: '9845123456',
    city: 'ದಾವಣಗೆರೆ',
    serviceType: 'ಆಯ ಗಣನೆ - ಗೃಹ ನಿರ್ಮಾಣ ವಾಸ್ತು',
    dateOfBirth: '1984-06-14',
    timeOfBirth: '07:30',
    timePeriod: 'AM',
    placeOfBirth: 'ದಾವಣಗೆರೆ',
    notes: 'ಹೊಸ ಮನೆ ನಿರ್ಮಾಣಕ್ಕೆ ನಿವೇಶನದ 30x40 ಅಳತೆಗೆ ಧ್ವಜ ಆಯ ಪರಿಶೀಲನೆ ಮಾಡಿಸಬೇಕು.',
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
    status: 'New'
  },
  {
    id: 'inq-102',
    fullName: 'ಮಂಜುನಾಥ್ ಭಟ್ (Manjunath Bhat)',
    phoneNumber: '9481987654',
    city: 'ಚನ್ನಗಿರಿ',
    serviceType: 'ಗ್ರಹದೋಷ ನಿವಾರಣೆ ಮತ್ತು ಪರಿಹಾರ',
    dateOfBirth: '1992-11-20',
    timeOfBirth: '02:15',
    timePeriod: 'PM',
    placeOfBirth: 'ಶಿವಮೊಗ್ಗ',
    notes: 'ಕುಜ ದೋಷ ನಿವಾರಣೆ ಮತ್ತು ಕಲ್ಯಾಣ ಜಾತಕ ಹೊಂದಾಣಿಕೆಗಾಗಿ ಮಾರ್ಗದರ್ಶನ.',
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
    status: 'Contacted'
  }
];

export function getStoredInquiries(): ClientInquiry[] {
  try {
    const raw = localStorage.getItem(INQUIRIES_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(INITIAL_MOCK_INQUIRIES));
      return INITIAL_MOCK_INQUIRIES;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_MOCK_INQUIRIES;
  }
}

export function saveNewInquiry(inquiry: Omit<ClientInquiry, 'id' | 'createdAt' | 'status'>): ClientInquiry {
  const current = getStoredInquiries();
  const newRecord: ClientInquiry = {
    ...inquiry,
    id: `inq-${Date.now()}`,
    createdAt: new Date().toISOString(),
    status: 'New'
  };
  const updated = [newRecord, ...current];
  try {
    localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('astrologer_inquiries_updated'));

    // Also async sync to Supabase
    Promise.resolve(
      supabase.from('inquiries').insert({
        id: newRecord.id,
        full_name: newRecord.fullName,
        phone_number: newRecord.phoneNumber,
        city: newRecord.city,
        service_type: newRecord.serviceType,
        date_of_birth: newRecord.dateOfBirth || null,
        time_of_birth: newRecord.timeOfBirth || null,
        time_period: newRecord.timePeriod || null,
        place_of_birth: newRecord.placeOfBirth || null,
        notes: newRecord.notes || '',
        status: newRecord.status,
        created_at: newRecord.createdAt
      })
    ).then(
      ({ error }) => {
        if (error) console.warn('Supabase inquiry sync warning:', error.message);
      },
      (e) => console.warn('Supabase inquiry sync error:', e)
    );
  } catch (e) {
    console.error('Failed to save inquiry', e);
  }
  return newRecord;
}

export function updateInquiryStatus(id: string, status: ClientInquiry['status']): void {
  const current = getStoredInquiries();
  const updated = current.map((item) => (item.id === id ? { ...item, status } : item));
  try {
    localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('astrologer_inquiries_updated'));

    Promise.resolve(supabase.from('inquiries').update({ status }).eq('id', id)).then(
      ({ error }) => {
        if (error) console.warn('Supabase update status warning:', error.message);
      },
      (e) => console.warn('Supabase update status error:', e)
    );
  } catch (e) {
    console.error('Failed to update inquiry', e);
  }
}

export function updateInquiryTimePeriod(id: string, timePeriod: 'AM' | 'PM'): void {
  const current = getStoredInquiries();
  const updated = current.map((item) => (item.id === id ? { ...item, timePeriod } : item));
  try {
    localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('astrologer_inquiries_updated'));

    Promise.resolve(supabase.from('inquiries').update({ time_period: timePeriod }).eq('id', id)).then(
      ({ error }) => {
        if (error) console.warn('Supabase update time period warning:', error.message);
      },
      (e) => console.warn('Supabase update time period error:', e)
    );
  } catch (e) {
    console.error('Failed to update inquiry time period', e);
  }
}

export function updateInquiryTimeOfBirth(id: string, timeOfBirth: string): void {
  const current = getStoredInquiries();
  const updated = current.map((item) => (item.id === id ? { ...item, timeOfBirth } : item));
  try {
    localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('astrologer_inquiries_updated'));

    Promise.resolve(supabase.from('inquiries').update({ time_of_birth: timeOfBirth }).eq('id', id)).then(
      ({ error }) => {
        if (error) console.warn('Supabase update time of birth warning:', error.message);
      },
      (e) => console.warn('Supabase update time of birth error:', e)
    );
  } catch (e) {
    console.error('Failed to update inquiry time of birth', e);
  }
}

export function deleteInquiry(id: string): void {
  const current = getStoredInquiries();
  const updated = current.filter((item) => item.id !== id);
  try {
    localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('astrologer_inquiries_updated'));

    Promise.resolve(supabase.from('inquiries').delete().eq('id', id)).then(
      ({ error }) => {
        if (error) console.warn('Supabase delete inquiry warning:', error.message);
      },
      (e) => console.warn('Supabase delete inquiry error:', e)
    );
  } catch (e) {
    console.error('Failed to delete inquiry', e);
  }
}

// ---------------- REVIEWS MANAGEMENT ----------------
export const DEFAULT_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Suresh Gowda',
    kannadaName: 'ಸುರೇಶ್ ಗೌಡ್ರು',
    place: 'Davangere',
    kannadaPlace: 'ದಾವಣಗೆರೆ',
    service: 'House Vastu Aaya',
    kannadaService: 'ಗೃಹ ನಿರ್ಮಾಣ ವಾಸ್ತು ಆಯ ಗಣನೆ',
    quote:
      'Before laying the foundation stone for our new house, Guruji Kumarappa calculated the Dhwaja Aaya and corrected the room dimensions. Our family has experienced tremendous peace and prosperity since moving in. His knowledge of traditional Vastu is peerless.',
    kannadaQuote:
      'ನಮ್ಮ ನೂತನ ಮನೆ ನಿರ್ಮಾಣದ ಮುನ್ನ ಜ್ಯೋತಿಷಿ ಕುಮಾರಪ್ಪನವರು ಧ್ವಜ ಆಯ ಲೆಕ್ಕ ಹಾಕಿ ಸರಿಯಾದ ಅಳತೆ ನಿಗದಿಪಡಿಸಿಕೊಟ್ಟರು. ಮನೆ ಸೇರಿದ ಮೇಲೆ ನಮ್ಮ ಸಂಸಾರದಲ್ಲಿ ಅಷ್ಟೈಶ್ವರ್ಯ ಮತ್ತು ಶಾಂತಿ ನೆಲೆಸಿದೆ. ಶಾಸ್ತ್ರೋಕ್ತ ವಾಸ್ತುವಿನಲ್ಲಿ ಗುರೂಜಿಯವರ ಅನುಭವ ಅತ್ಯಂತ ಅಪಾರ.',
    rating: 5,
    createdAt: '2026-02-10'
  },
  {
    id: 'rev-2',
    name: 'Manjula & Ramesh',
    kannadaName: 'ಮಂಜುಳಾ ಮತ್ತು ರಮೇಶ್',
    place: 'Channagiri',
    kannadaPlace: 'ಚನ್ನಗಿರಿ',
    service: 'Dosha Nivarane & Marriage Kundali',
    kannadaService: 'ಗ್ರಹದೋಷ ನಿವಾರಣೆ & ವಿವಾಹ ಜಾತಕ',
    quote:
      'My daughter was facing repeated marriage delays due to severe Kuja Dosha. Astrologer Kumarappa guided us with simple, peaceful pariharas instead of expensive rituals. Within 6 months, she got married into a loving and respectful family.',
    kannadaQuote:
      'ನಮ್ಮ ಮಗಳಿಗೆ ಕುಜ ದೋಷದಿಂದ ವಿವಾಹ ಪದೇ ಪದೇ ಮುಂದೂಡಲಾಗುತ್ತಿತ್ತು. ಕುಮಾರಪ್ಪ ಗುರೂಜಿ ದುಬಾರಿ ಹೋಮ-ಹವನಗಳಿಲ್ಲದೆ ಸಾತ್ವಿಕ ಪರಿಹಾರ ತಿಳಿಸಿಕೊಟ್ಟರು. ಕೇವಲ 6 ತಿಂಗಳಲ್ಲಿ ಒಳ್ಳೆಯ ಸಂಬಂಧ ಕುದುರಿ ನೆಮ್ಮದಿಯ ವಿವಾಹ ನೆರವೇರಿತು.',
    rating: 5,
    createdAt: '2026-03-05'
  },
  {
    id: 'rev-3',
    name: 'Anand Kumar',
    kannadaName: 'ಆನಂದ್ ಕುಮಾರ್',
    place: 'Shivamogga',
    kannadaPlace: 'ಶಿವಮೊಗ್ಗ',
    service: 'Palmistry & Complete Problem Resolution',
    kannadaService: 'ಹಸ್ತಸಾಮುದ್ರಿಕಾ & ಸರ್ವ ಸಮಸ್ಯೆ ಪರಿಹಾರ',
    quote:
      'Guruji read my palm lines with astonishing accuracy—he pointed out my exact career setback year and guided me through business remedies. His predictions and advice gave me immense clarity and confidence.',
    kannadaQuote:
      'ಗುರೂಜಿ ನನ್ನ ಹಸ್ತ ರೇಖೆಗಳನ್ನು ನೋಡಿ ಹಿಂದಿನ ವ್ಯಾಪಾರದ ಹಿನ್ನಡೆಯನ್ನು ನಿಖರವಾಗಿ ಹೇಳಿದರು. ಅವರು ನೀಡಿದ ಮಾರ್ಗದರ್ಶನದಿಂದ ವ್ಯಾಪಾರದಲ್ಲಿ ಹೊಸ ಚೇತರಿಕೆ ಕಂಡೆ. ಕಷ್ಟದ ಸಮಯದಲ್ಲಿ ಅವರು ನೀಡಿದ ಧೈರ್ಯ ಅವಿಸ್ಮರಣೀಯ.',
    rating: 5,
    createdAt: '2026-03-18'
  }
];

export function getStoredReviews(): ReviewItem[] {
  try {
    const raw = localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(DEFAULT_REVIEWS));
      return DEFAULT_REVIEWS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_REVIEWS;
  } catch {
    return DEFAULT_REVIEWS;
  }
}

export function saveNewReview(review: Omit<ReviewItem, 'id'>): ReviewItem {
  const current = getStoredReviews();
  const newRecord: ReviewItem = {
    ...review,
    id: `rev-${Date.now()}`,
    createdAt: new Date().toISOString()
  };
  const updated = [newRecord, ...current];
  try {
    localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('astrologer_reviews_updated'));

    // Also sync to Supabase
    Promise.resolve(
      supabase.from('reviews').insert({
        id: newRecord.id,
        name: newRecord.name,
        kannada_name: newRecord.kannadaName || null,
        place: newRecord.place,
        kannada_place: newRecord.kannadaPlace || null,
        service: newRecord.service || null,
        kannada_service: newRecord.kannadaService || null,
        quote: newRecord.quote,
        kannada_quote: newRecord.kannadaQuote || null,
        rating: newRecord.rating || 5,
        created_at: newRecord.createdAt
      })
    ).then(
      ({ error }) => {
        if (error) console.warn('Supabase review insert warning:', error.message);
      },
      (e) => console.warn('Supabase review insert error:', e)
    );
  } catch (e) {
    console.error('Failed to save review', e);
  }
  return newRecord;
}

export function deleteReview(id: string): void {
  const current = getStoredReviews();
  const updated = current.filter((item) => item.id !== id);
  try {
    localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('astrologer_reviews_updated'));

    Promise.resolve(supabase.from('reviews').delete().eq('id', id)).then(
      ({ error }) => {
        if (error) console.warn('Supabase delete review warning:', error.message);
      },
      (e) => console.warn('Supabase delete review error:', e)
    );
  } catch (e) {
    console.error('Failed to delete review', e);
  }
}

// ---------------- PIN & AUTHENTICATION (SUPABASE CONNECTED) ----------------
export function getAdminPin(): string {
  try {
    return localStorage.getItem(ADMIN_PIN_KEY) || DEFAULT_ADMIN_PIN;
  } catch {
    return DEFAULT_ADMIN_PIN;
  }
}

export async function setAdminPin(newPin: string): Promise<boolean> {
  try {
    // 1. Save locally for instant session recognition
    localStorage.setItem(ADMIN_PIN_KEY, newPin);

    // 2. Persist to Supabase backend so it works across all devices and browsers
    try {
      const { error } = await supabase.from('site_settings').upsert({
        key: 'admin_pin',
        value: newPin,
        updated_at: new Date().toISOString()
      });
      if (error) {
        console.warn('Supabase site_settings save PIN warning:', error.message);
      }
    } catch (sbErr) {
      console.warn('Could not sync PIN to Supabase:', sbErr);
    }

    return true;
  } catch {
    return false;
  }
}

export function isAdminAuthenticated(): boolean {
  try {
    return sessionStorage.getItem(ADMIN_AUTH_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setAdminSession(auth: boolean): void {
  try {
    if (auth) {
      sessionStorage.setItem(ADMIN_AUTH_KEY, 'true');
    } else {
      sessionStorage.removeItem(ADMIN_AUTH_KEY);
    }
  } catch {
    // ignore
  }
}

// ---------------- GLOBAL SUPABASE SYNC RUNNER ----------------
// Fetches the latest Admin Photo, Admin PIN, and Reviews from Supabase
// whenever any visitor or admin loads the website.
export async function syncFromSupabase(): Promise<{
  photoLoaded: boolean;
  pinLoaded: boolean;
  reviewsLoaded: boolean;
  inquiriesLoaded: boolean;
}> {
  const result = {
    photoLoaded: false,
    pinLoaded: false,
    reviewsLoaded: false,
    inquiriesLoaded: false
  };

  try {
    // 1. Fetch site_settings (Admin PIN and Admin Photo)
    const { data: settingsData, error: settingsError } = await supabase
      .from('site_settings')
      .select('key, value');

    if (!settingsError && Array.isArray(settingsData)) {
      for (const item of settingsData) {
        if (item.key === 'admin_photo' && item.value) {
          localStorage.setItem(PHOTO_STORAGE_KEY, item.value);
          window.dispatchEvent(new Event('astrologer_photo_updated'));
          result.photoLoaded = true;
        }
        if (item.key === 'admin_pin' && item.value) {
          localStorage.setItem(ADMIN_PIN_KEY, item.value);
          result.pinLoaded = true;
        }
      }
    }

    // 2. Fetch reviews from Supabase table
    const { data: reviewsData, error: reviewsError } = await supabase
      .from('reviews')
      .select('*')
      .order('created_at', { ascending: false });

    if (!reviewsError && Array.isArray(reviewsData) && reviewsData.length > 0) {
      const mapped: ReviewItem[] = reviewsData.map((row) => ({
        id: row.id,
        name: row.name,
        kannadaName: row.kannada_name || undefined,
        place: row.place,
        kannadaPlace: row.kannada_place || undefined,
        service: row.service || undefined,
        kannadaService: row.kannada_service || undefined,
        quote: row.quote,
        kannadaQuote: row.kannada_quote || undefined,
        rating: row.rating || 5,
        createdAt: row.created_at
      }));
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(mapped));
      window.dispatchEvent(new Event('astrologer_reviews_updated'));
      result.reviewsLoaded = true;
    }

    // 3. Fetch inquiries from Supabase table
    const { data: inquiriesData, error: inqError } = await supabase
      .from('inquiries')
      .select('*')
      .order('created_at', { ascending: false });

    if (!inqError && Array.isArray(inquiriesData) && inquiriesData.length > 0) {
      const mappedInq: ClientInquiry[] = inquiriesData.map((row) => ({
        id: row.id,
        fullName: row.full_name,
        phoneNumber: row.phone_number,
        city: row.city || '',
        serviceType: row.service_type || '',
        dateOfBirth: row.date_of_birth || undefined,
        timeOfBirth: row.time_of_birth || undefined,
        timePeriod: row.time_period || undefined,
        placeOfBirth: row.place_of_birth || undefined,
        notes: row.notes || '',
        status: row.status || 'New',
        createdAt: row.created_at
      }));
      localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(mappedInq));
      window.dispatchEvent(new Event('astrologer_inquiries_updated'));
      result.inquiriesLoaded = true;
    }
  } catch (err) {
    console.warn('Supabase background sync completed with fallback:', err);
  }

  return result;
}
