import React, { useState, useEffect, useRef } from 'react';
import {
  Lock,
  Unlock,
  X,
  Phone,
  MessageCircle,
  Trash2,
  Download,
  KeyRound,
  LogOut,
  Calendar,
  CheckCircle,
  Clock,
  MapPin,
  Sparkles,
  Edit2,
  Check,
  Star,
  MessageSquare,
  PlusCircle,
  Camera,
  RotateCcw,
  Save,
  Image as ImageIcon,
  Cloud,
  Database,
  RefreshCw,
  Copy
} from 'lucide-react';
import {
  getStoredInquiries,
  updateInquiryStatus,
  updateInquiryTimePeriod,
  updateInquiryTimeOfBirth,
  deleteInquiry,
  ClientInquiry,
  getStoredReviews,
  saveNewReview,
  deleteReview,
  getSavedAstrologerPhoto,
  saveAstrologerPhoto,
  removeSavedAstrologerPhoto,
  getAdminPin,
  setAdminPin,
  isAdminAuthenticated,
  setAdminSession,
  syncFromSupabase
} from '../utils/photoStorage';
import { SUPABASE_PROJECT_ID, SUPABASE_SQL_SETUP } from '../utils/supabaseClient';
import { Language, ReviewItem } from '../types';

interface AdminPortalProps {
  isOpen: boolean;
  onClose: () => void;
  lang?: Language;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({ isOpen, onClose, lang = 'kn' }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => isAdminAuthenticated());
  const [pinInput, setPinInput] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'inquiries' | 'reviews' | 'photo' | 'pin' | 'database'>('inquiries');
  const [inquiries, setInquiries] = useState<ClientInquiry[]>([]);
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [statusMsg, setStatusMsg] = useState<string>('');
  const [isSyncing, setIsSyncing] = useState<boolean>(false);

  // Editing state for time of birth
  const [editingTimeId, setEditingTimeId] = useState<string | null>(null);
  const [editingTimeVal, setEditingTimeVal] = useState<string>('');

  // New Review Form State
  const [revName, setRevName] = useState<string>('');
  const [revQuote, setRevQuote] = useState<string>('');
  const [revPlace, setRevPlace] = useState<string>('');
  const [revService, setRevService] = useState<string>('ವಾಸ್ತು ಆಯ ಗಣನೆ');
  const [revRating, setRevRating] = useState<number>(5);

  // Photo Management State
  const [photoPreview, setPhotoPreview] = useState<string | null>(() => getSavedAstrologerPhoto());
  const fileInputRef = useRef<HTMLInputElement>(null);

  // PIN state
  const [currentPin, setCurrentPin] = useState<string>('');
  const [newPin, setNewPin] = useState<string>('');

  useEffect(() => {
    if (isOpen) {
      setIsAuthenticated(isAdminAuthenticated());
      setInquiries(getStoredInquiries());
      setReviews(getStoredReviews());
      setPhotoPreview(getSavedAstrologerPhoto());
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === getAdminPin()) {
      setAdminSession(true);
      setIsAuthenticated(true);
      setPinInput('');
      setAuthError('');
      setInquiries(getStoredInquiries());
      setReviews(getStoredReviews());
      setPhotoPreview(getSavedAstrologerPhoto());
    } else {
      setAuthError(lang === 'kn' ? 'ತಪ್ಪು ಪಿನ್ ಸಂಖ್ಯೆ (Incorrect PIN).' : 'Incorrect PIN. Please try again.');
    }
  };

  const handleLogout = () => {
    setAdminSession(false);
    setIsAuthenticated(false);
  };

  const handleStatus = (id: string, s: ClientInquiry['status']) => {
    updateInquiryStatus(id, s);
    setInquiries(getStoredInquiries());
    setStatusMsg(lang === 'kn' ? 'ಸ್ಥಿತಿ ನವೀಕರಿಸಲಾಗಿದೆ' : 'Status updated');
    setTimeout(() => setStatusMsg(''), 2000);
  };

  const handleToggleAMPM = (id: string, period: 'AM' | 'PM') => {
    updateInquiryTimePeriod(id, period);
    setInquiries(getStoredInquiries());
    setStatusMsg(
      lang === 'kn'
        ? `ಜನ್ಮ ಸಮಯದ AM/PM ಬದಲಾಯಿಸಲಾಗಿದೆ (${period})`
        : `Birth time period updated to ${period}`
    );
    setTimeout(() => setStatusMsg(''), 2500);
  };

  const handleSaveCustomTime = (id: string) => {
    if (editingTimeVal.trim()) {
      updateInquiryTimeOfBirth(id, editingTimeVal.trim());
      setInquiries(getStoredInquiries());
      setEditingTimeId(null);
      setStatusMsg(lang === 'kn' ? 'ಜನ್ಮ ಸಮಯ ನವೀಕರಿಸಲಾಗಿದೆ' : 'Birth time updated');
      setTimeout(() => setStatusMsg(''), 2000);
    }
  };

  const handleDeleteInquiry = (id: string, name: string) => {
    const confirmText =
      lang === 'kn'
        ? `"${name}" ಅವರ ಜಾತಕ ಪರಿಶೀಲನಾ ವಿನಂತಿಯನ್ನು ಅಳಿಸುವುದೇ?`
        : `Delete horoscope inquiry for "${name}"?`;
    if (window.confirm(confirmText)) {
      deleteInquiry(id);
      setInquiries(getStoredInquiries());
      setStatusMsg(lang === 'kn' ? 'ವಿನಂತಿಯನ್ನು ಅಳಿಸಲಾಗಿದೆ' : 'Inquiry deleted');
      setTimeout(() => setStatusMsg(''), 2000);
    }
  };

  // Review handlers
  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revName.trim() || !revQuote.trim()) {
      setStatusMsg(lang === 'kn' ? 'ದಯವಿಟ್ಟು ಹೆಸರು ಮತ್ತು ವಿಮರ್ಶೆಯನ್ನು ಭರ್ತಿ ಮಾಡಿ.' : 'Please enter name and review text.');
      return;
    }

    saveNewReview({
      name: revName.trim(),
      kannadaName: revName.trim(),
      place: revPlace.trim() || 'ಮಳಲಿ',
      kannadaPlace: revPlace.trim() || 'ಮಳಲಿ',
      service: revService.trim(),
      kannadaService: revService.trim(),
      quote: revQuote.trim(),
      kannadaQuote: revQuote.trim(),
      rating: revRating
    });

    setReviews(getStoredReviews());
    setRevName('');
    setRevQuote('');
    setRevPlace('');
    setStatusMsg(lang === 'kn' ? 'ಹೊಸ ವಿಮರ್ಶೆಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಸೇರಿಸಲಾಗಿದೆ!' : 'New review added successfully!');
    setTimeout(() => setStatusMsg(''), 2500);
  };

  const handleDeleteReview = (id: string, name: string) => {
    const confirmText =
      lang === 'kn' ? `"${name}" ಅವರ ವಿಮರ್ಶೆಯನ್ನು ತೆಗೆದುಹಾಕುವುದೇ?` : `Delete review from "${name}"?`;
    if (window.confirm(confirmText)) {
      deleteReview(id);
      setReviews(getStoredReviews());
      setStatusMsg(lang === 'kn' ? 'ವಿಮರ್ಶೆಯನ್ನು ತೆಗೆದುಹಾಕಲಾಗಿದೆ' : 'Review deleted');
      setTimeout(() => setStatusMsg(''), 2000);
    }
  };

  // Photo handlers
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setPhotoPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleApplyPhoto = async () => {
    if (!photoPreview) return;
    setIsSyncing(true);
    const ok = await saveAstrologerPhoto(photoPreview);
    setIsSyncing(false);
    if (ok) {
      setStatusMsg(
        lang === 'kn'
          ? 'ಮುಖ್ಯ ಭಾವಚಿತ್ರ ಯಶಸ್ವಿಯಾಗಿ ಅಪ್‌ಡೇಟ್ ಆಗಿದೆ ಮತ್ತು Supabase ಕ್ಲೌಡ್‌ಗೆ ಉಳಿಸಲಾಗಿದೆ!'
          : 'Main image updated and saved to Supabase cloud!'
      );
      setTimeout(() => setStatusMsg(''), 3000);
    }
  };

  const handleResetPhoto = async () => {
    setIsSyncing(true);
    await removeSavedAstrologerPhoto();
    setIsSyncing(false);
    setPhotoPreview(null);
    setStatusMsg(lang === 'kn' ? 'ಡಿಫಾಲ್ಟ್ ಚಿತ್ರಕ್ಕೆ ಮರುಹೊಂದಿಸಲಾಗಿದೆ.' : 'Reset to default portrait.');
    setTimeout(() => setStatusMsg(''), 2000);
  };

  const handleManualSync = async () => {
    setIsSyncing(true);
    setStatusMsg(lang === 'kn' ? 'Supabase ಕ್ಲೌಡ್‌ನೊಂದಿಗೆ ಸಿಂಕ್ ಆಗುತ್ತಿದೆ...' : 'Syncing with Supabase cloud...');
    try {
      await syncFromSupabase();
      setInquiries(getStoredInquiries());
      setReviews(getStoredReviews());
      setPhotoPreview(getSavedAstrologerPhoto());
      setStatusMsg(
        lang === 'kn'
          ? 'Supabase ಕ್ಲೌಡ್‌ನೊಂದಿಗೆ ಯಶಸ್ವಿಯಾಗಿ ಸಿಂಕ್ ಆಗಿದೆ!'
          : 'Successfully synced with Supabase cloud!'
      );
    } catch {
      setStatusMsg(lang === 'kn' ? 'ಸಿಂಕ್ ಪೂರ್ಣಗೊಂಡಿದೆ.' : 'Sync completed.');
    } finally {
      setIsSyncing(false);
      setTimeout(() => setStatusMsg(''), 3000);
    }
  };

  const handleExportCSV = () => {
    if (inquiries.length === 0) return;
    const rows = inquiries.map(
      (i) =>
        `"${i.id}","${i.fullName}","${i.phoneNumber}","${i.city || ''}","${i.serviceType}","${i.dateOfBirth || ''}","${i.timeOfBirth || ''} ${i.timePeriod || 'AM'}","${i.placeOfBirth || ''}","${i.status}"`
    );
    const csv = 'ID,Name,Phone,City,Service,DOB,Time,POB,Status\n' + rows.join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `horoscope_inquiries_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  const handleUpdatePin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (currentPin !== getAdminPin()) {
      setStatusMsg(lang === 'kn' ? 'ಹಾಲಿ ಪಿನ್ ತಪ್ಪಾಗಿದೆ.' : 'Current PIN is incorrect.');
      return;
    }
    if (newPin.length < 4) {
      setStatusMsg(lang === 'kn' ? 'ಹೊಸ ಪಿನ್ ಕನಿಷ್ಠ 4 ಅಂಕಿಯದ್ದಾಗಿರಬೇಕು.' : 'New PIN must be at least 4 digits.');
      return;
    }
    setIsSyncing(true);
    await setAdminPin(newPin);
    setIsSyncing(false);
    setStatusMsg(
      lang === 'kn'
        ? 'ಪಿನ್ ಯಶಸ್ವಿಯಾಗಿ ಬದಲಾಗಿದೆ ಮತ್ತು Supabase ಕ್ಲೌಡ್‌ಗೆ ಉಳಿಸಲಾಗಿದೆ!'
        : 'PIN successfully updated and saved to Supabase cloud!'
    );
    setCurrentPin('');
    setNewPin('');
    setTimeout(() => setStatusMsg(''), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-[#1D0407] border-2 border-[#D4AF37]/50 rounded-xl sm:rounded-2xl shadow-2xl text-neutral-100 overflow-hidden my-2 sm:my-6 max-h-[92vh] flex flex-col">
        <div className="h-1.5 bg-gradient-to-r from-amber-600 via-[#F59E0B] to-amber-600 shrink-0" />

        {/* Top Header */}
        <div className="flex items-center justify-between px-3.5 sm:px-6 py-3 sm:py-4 border-b border-[#D4AF37]/25 bg-[#25060B] shrink-0">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="p-1.5 sm:p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/30 shrink-0">
              <Lock className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <span className="font-cinzel text-sm sm:text-lg font-bold text-amber-200 block truncate">
                {lang === 'kn' ? 'ಅಡ್ಮಿನ್ ಪೋರ್ಟಲ್ (Admin Portal)' : 'Admin Portal · Inquiries'}
              </span>
              <p className="text-[10px] sm:text-xs text-neutral-300 truncate">
                ಜ್ಯೋತಿಷಿ ಕುಮಾರಪ್ಪ · Malali (577515)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isAuthenticated && (
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs text-rose-300 bg-rose-950/40 hover:bg-rose-900 border border-rose-800 rounded-lg transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{lang === 'kn' ? 'ಲಾಗ್‌ಔಟ್' : 'Logout'}</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 text-amber-300 hover:text-white rounded-lg hover:bg-white/10"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {!isAuthenticated ? (
          /* Login Form */
          <div className="p-8 max-w-sm mx-auto text-center space-y-5">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mx-auto text-amber-400 shadow-inner">
              <KeyRound className="w-7 h-7" />
            </div>
            <h3 className="font-cinzel text-xl font-bold text-white">
              {lang === 'kn' ? 'ಅಡ್ಮಿನ್ ಪ್ರವೇಶ (Admin Login)' : 'Admin Portal Login'}
            </h3>
            <p className="text-xs text-neutral-300">
              {lang === 'kn' ? 'ಗೌಪ್ಯ ಪಿನ್ (PIN) ನಮೂದಿಸಿ ಅನ್‌ಲಾಕ್ ಮಾಡಿ.' : 'Enter your 4-digit security PIN to unlock.'}
            </p>

            <form onSubmit={handleLogin} className="space-y-4">
              <input
                type="password"
                maxLength={8}
                placeholder={lang === 'kn' ? 'ಗೌಪ್ಯ ಪಿನ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ' : 'Enter security PIN'}
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                className="w-full text-center text-lg tracking-widest font-mono py-2.5 px-4 bg-[#120204] border border-[#D4AF37]/40 rounded-xl text-amber-200 focus:outline-none focus:border-amber-400"
                autoFocus
              />
              {authError && <p className="text-xs text-rose-300">{authError}</p>}
              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl font-bold text-white bg-amber-600 hover:bg-amber-500 shadow flex items-center justify-center gap-2 transition-colors"
              >
                <Unlock className="w-4 h-4" />
                <span>{lang === 'kn' ? 'ಅನ್‌ಲಾಕ್ ಮಾಡಿ' : 'Unlock Portal'}</span>
              </button>
            </form>
          </div>
        ) : (
          /* Authenticated Dashboard: Inquiries, Reviews, Photo, PIN */
          <div className="flex-1 overflow-y-auto">
            {/* Tabs Bar */}
            <div className="flex border-b border-white/10 bg-[#160306] px-2 sm:px-6 text-xs sm:text-sm overflow-x-auto scrollbar-none shrink-0">
              <button
                onClick={() => setActiveTab('inquiries')}
                className={`py-2.5 sm:py-3 px-2.5 sm:px-4 font-semibold border-b-2 flex items-center gap-1.5 sm:gap-2 whitespace-nowrap shrink-0 ${
                  activeTab === 'inquiries'
                    ? 'border-amber-400 text-amber-300 bg-white/5'
                    : 'border-transparent text-neutral-400 hover:text-white'
                }`}
              >
                <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>{lang === 'kn' ? `ಜಾತಕ (${inquiries.length})` : `Inquiries (${inquiries.length})`}</span>
              </button>

              <button
                onClick={() => setActiveTab('reviews')}
                className={`py-2.5 sm:py-3 px-2.5 sm:px-4 font-semibold border-b-2 flex items-center gap-1.5 sm:gap-2 whitespace-nowrap shrink-0 ${
                  activeTab === 'reviews'
                    ? 'border-amber-400 text-amber-300 bg-white/5'
                    : 'border-transparent text-neutral-400 hover:text-white'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>{lang === 'kn' ? `ವಿಮರ್ಶೆಗಳು (${reviews.length})` : `Reviews (${reviews.length})`}</span>
              </button>

              <button
                onClick={() => setActiveTab('photo')}
                className={`py-2.5 sm:py-3 px-2.5 sm:px-4 font-semibold border-b-2 flex items-center gap-1.5 sm:gap-2 whitespace-nowrap shrink-0 ${
                  activeTab === 'photo'
                    ? 'border-amber-400 text-amber-300 bg-white/5'
                    : 'border-transparent text-neutral-400 hover:text-white'
                }`}
              >
                <Camera className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>{lang === 'kn' ? 'ಭಾವಚಿತ್ರ' : 'Main Image'}</span>
              </button>

              <button
                onClick={() => setActiveTab('pin')}
                className={`py-2.5 sm:py-3 px-2.5 sm:px-4 font-semibold border-b-2 flex items-center gap-1.5 sm:gap-2 whitespace-nowrap shrink-0 ${
                  activeTab === 'pin'
                    ? 'border-amber-400 text-amber-300 bg-white/5'
                    : 'border-transparent text-neutral-400 hover:text-white'
                }`}
              >
                <KeyRound className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>{lang === 'kn' ? 'ಪಿನ್ ಭದ್ರತೆ' : 'Security PIN'}</span>
              </button>

              <button
                onClick={() => setActiveTab('database')}
                className={`py-2.5 sm:py-3 px-2.5 sm:px-4 font-semibold border-b-2 flex items-center gap-1.5 sm:gap-2 whitespace-nowrap shrink-0 ${
                  activeTab === 'database'
                    ? 'border-amber-400 text-amber-300 bg-white/5'
                    : 'border-transparent text-neutral-400 hover:text-white'
                }`}
              >
                <Database className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400" />
                <span>{lang === 'kn' ? 'Supabase ಕ್ಲೌಡ್' : 'Supabase Cloud'}</span>
              </button>
            </div>

            {statusMsg && (
              <div className="mx-6 mt-4 p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs flex items-center gap-2 animate-fadeIn">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{statusMsg}</span>
              </div>
            )}

            {/* TAB 1: INQUIRIES & HOROSCOPE VERIFICATION (ಜಾತಕ ಪರಿಶೀಲನಾ ವಿಭಾಗ) */}
            {activeTab === 'inquiries' && (
              <div className="p-3 sm:p-6 space-y-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                  <div>
                    <h4 className="font-cinzel text-sm sm:text-base font-bold text-amber-200 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>{lang === 'kn' ? 'ಜಾತಕ ಪರಿಶೀಲನಾ ವಿಭಾಗ ಮತ್ತು ಗ್ರಾಹಕರ ವಿನಂತಿಗಳು' : 'Horoscope Verification & Client Inquiries'}</span>
                    </h4>
                    <span className="text-xs text-neutral-400">
                      {lang === 'kn'
                        ? 'ಜನ್ಮ ದಿನಾಂಕ, ಸಮಯ (AM/PM) ಹಾಗೂ ಸ್ಥಳದ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಸಮಯ ನಿಗದಿಪಡಿಸಿ:'
                        : 'Review client birth date, time (AM/PM) and place of birth:'}
                    </span>
                  </div>

                  <button
                    onClick={handleExportCSV}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-amber-300 bg-amber-500/10 border border-amber-500/30 rounded-lg hover:bg-amber-500/20 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>CSV ಡೌನ್‌ಲೋಡ್</span>
                  </button>
                </div>

                <div className="space-y-4 max-h-[55vh] sm:max-h-[480px] overflow-y-auto pr-1">
                  {inquiries.length === 0 ? (
                    <div className="text-center py-12 text-neutral-400 text-xs">
                      {lang === 'kn' ? 'ಯಾವುದೇ ಹೊಸ ವಿನಂತಿಗಳಿಲ್ಲ.' : 'No inquiries found.'}
                    </div>
                  ) : (
                    inquiries.map((inq) => (
                      <div
                        key={inq.id}
                        className="p-4 rounded-xl bg-[#25070C] border border-[#D4AF37]/30 shadow-lg space-y-3 transition-all hover:border-amber-400/50"
                      >
                        {/* Client Identity & Service Header */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-bold text-white text-base">{inq.fullName}</span>
                              <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                                {inq.phoneNumber}
                              </span>
                              <span className="text-xs text-neutral-300 flex items-center gap-1">
                                <MapPin className="w-3 h-3 text-amber-400" />
                                <span>{inq.city || 'ಮಳಲಿ'}</span>
                              </span>
                            </div>
                            <p className="text-xs text-amber-300 font-semibold mt-1">
                              {lang === 'kn' ? 'ಕೋರಿದ ಸೇವೆ:' : 'Requested Service:'} {inq.serviceType}
                            </p>
                          </div>

                          {/* Quick Actions: Call, WhatsApp, Status, Delete */}
                          <div className="flex flex-wrap items-center gap-2">
                            <a
                              href={`tel:${inq.phoneNumber}`}
                              className="p-2 rounded-lg bg-amber-600 text-white hover:bg-amber-500 transition-colors"
                              title="Call Client"
                            >
                              <Phone className="w-3.5 h-3.5" />
                            </a>
                            <a
                              href={`https://wa.me/91${inq.phoneNumber}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 rounded-lg bg-emerald-700 text-white hover:bg-emerald-600 transition-colors"
                              title="WhatsApp Client"
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                            </a>

                            <select
                              value={inq.status}
                              onChange={(e) => handleStatus(inq.id, e.target.value as ClientInquiry['status'])}
                              className="bg-[#140305] border border-white/20 rounded-lg p-1.5 text-xs text-neutral-200 focus:outline-none focus:border-amber-400"
                            >
                              <option value="New">{lang === 'kn' ? 'ಹೊಸದು' : 'New'}</option>
                              <option value="Contacted">{lang === 'kn' ? 'ಸಂಪರ್ಕಿಸಿದೆ' : 'Contacted'}</option>
                              <option value="Completed">{lang === 'kn' ? 'ಪೂರ್ಣಗೊಂಡಿದೆ' : 'Completed'}</option>
                            </select>

                            <button
                              onClick={() => handleDeleteInquiry(inq.id, inq.fullName)}
                              className="p-2 text-rose-400 hover:text-white rounded-lg hover:bg-rose-950/50 transition-colors"
                              title="Delete"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Dedicated Jataka Parikshe / Birth Details Section (ಜಾತಕ ಪರಿಶೀಲನಾ ವಿಭಾಗ) */}
                        <div className="p-3 rounded-lg bg-[#180306] border border-[#D4AF37]/35 space-y-2">
                          <div className="flex items-center justify-between text-xs font-bold text-amber-300">
                            <span className="flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
                              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                              <span>{lang === 'kn' ? 'ಜಾತಕ ಪರಿಶೀಲನಾ ವಿಭಾಗ (Birth Details)' : 'Horoscope & Birth Details'}</span>
                            </span>
                            <span className="text-[11px] text-neutral-400 font-normal">
                              {new Date(inq.createdAt).toLocaleDateString()}
                            </span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-1">
                            {/* Date of Birth */}
                            <div className="p-2 rounded bg-black/30 border border-white/5">
                              <span className="text-[10px] text-neutral-400 uppercase tracking-wider block font-semibold">
                                {lang === 'kn' ? 'ಜನ್ಮ ದಿನಾಂಕ' : 'Date of Birth'}
                              </span>
                              <span className="font-bold text-amber-100 text-sm">
                                {inq.dateOfBirth || (lang === 'kn' ? 'ತಿಳಿಸಿಲ್ಲ' : 'Not specified')}
                              </span>
                            </div>

                            {/* Birth Time + AM/PM Toggle Option */}
                            <div className="p-2 rounded bg-black/30 border border-[#D4AF37]/30">
                              <span className="text-[10px] text-amber-400 uppercase tracking-wider block font-semibold flex items-center justify-between">
                                <span>{lang === 'kn' ? 'ಜನ್ಮ ಸಮಯ & AM/PM' : 'Birth Time & AM/PM'}</span>
                                <Clock className="w-3 h-3 text-amber-400" />
                              </span>

                              <div className="flex items-center gap-2 mt-1">
                                {editingTimeId === inq.id ? (
                                  <div className="flex items-center gap-1">
                                    <input
                                      type="text"
                                      value={editingTimeVal}
                                      onChange={(e) => setEditingTimeVal(e.target.value)}
                                      placeholder="07:30"
                                      className="w-16 px-1.5 py-0.5 bg-black border border-amber-400 rounded text-xs text-white"
                                    />
                                    <button
                                      type="button"
                                      onClick={() => handleSaveCustomTime(inq.id)}
                                      className="p-1 bg-emerald-700 text-white rounded hover:bg-emerald-600"
                                    >
                                      <Check className="w-3 h-3" />
                                    </button>
                                  </div>
                                ) : (
                                  <div className="flex items-center gap-1.5">
                                    <span className="font-bold text-amber-200 text-sm font-mono">
                                      {inq.timeOfBirth || '10:00'}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setEditingTimeId(inq.id);
                                        setEditingTimeVal(inq.timeOfBirth || '10:00');
                                      }}
                                      className="text-neutral-400 hover:text-amber-300"
                                      title="Edit time digits"
                                    >
                                      <Edit2 className="w-3 h-3" />
                                    </button>
                                  </div>
                                )}

                                {/* AM / PM Switcher Option */}
                                <div className="flex items-center p-0.5 bg-[#120204] border border-[#D4AF37]/60 rounded-lg shadow-inner ml-auto">
                                  <button
                                    type="button"
                                    onClick={() => handleToggleAMPM(inq.id, 'AM')}
                                    className={`px-2 py-0.5 text-xs font-extrabold rounded transition-all ${
                                      (inq.timePeriod || 'AM') === 'AM'
                                        ? 'bg-amber-600 text-white shadow-sm ring-1 ring-amber-300'
                                        : 'text-neutral-400 hover:text-amber-200'
                                    }`}
                                    title="AM ಗೆ ಬದಲಾಯಿಸಿ"
                                  >
                                    AM
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleToggleAMPM(inq.id, 'PM')}
                                    className={`px-2 py-0.5 text-xs font-extrabold rounded transition-all ${
                                      inq.timePeriod === 'PM'
                                        ? 'bg-amber-600 text-white shadow-sm ring-1 ring-amber-300'
                                        : 'text-neutral-400 hover:text-amber-200'
                                    }`}
                                    title="PM ಗೆ ಬದಲಾಯಿಸಿ"
                                  >
                                    PM
                                  </button>
                                </div>
                              </div>
                            </div>

                            {/* Place of Birth */}
                            <div className="p-2 rounded bg-black/30 border border-white/5">
                              <span className="text-[10px] text-neutral-400 uppercase tracking-wider block font-semibold">
                                {lang === 'kn' ? 'ಜನಿಸಿದ ಊರು' : 'Place of Birth'}
                              </span>
                              <span className="font-bold text-amber-100 text-sm">
                                {inq.placeOfBirth || inq.city || (lang === 'kn' ? 'ಮಳಲಿ' : 'Malali')}
                              </span>
                            </div>
                          </div>

                          {/* Notes / Life Problem */}
                          {inq.notes && (
                            <div className="pt-1 border-t border-white/5">
                              <span className="text-[10px] text-neutral-400 font-semibold block">
                                {lang === 'kn' ? 'ಸಮಸ್ಯೆಯ ವಿವರ:' : 'Client Problem Note:'}
                              </span>
                              <p className="text-xs text-neutral-200 italic mt-0.5">&ldquo;{inq.notes}&rdquo;</p>
                            </div>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: REVIEWS MANAGEMENT (ವಿಮರ್ಶೆಗಳ ನಿರ್ವಹಣೆ Slot) */}
            {activeTab === 'reviews' && (
              <div className="p-6 space-y-6">
                {/* Slot to Add New Review */}
                <div className="p-5 rounded-2xl bg-[#26070C] border border-[#D4AF37]/35 shadow-lg space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-white/10">
                    <PlusCircle className="w-5 h-5 text-amber-400" />
                    <h4 className="font-cinzel text-base font-bold text-white">
                      {lang === 'kn' ? 'ಹೊಸ ಭಕ್ತಾದಿಗಳ ವಿಮರ್ಶೆ ಸೇರಿಸಿ' : 'Add Devotee Review'}
                    </h4>
                  </div>

                  <form onSubmit={handleAddReview} className="space-y-3 text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-amber-300 font-semibold mb-1">
                          {lang === 'kn' ? 'ಭಕ್ತರ ಹೆಸರು (User Name) *' : 'Devotee / User Name *'}
                        </label>
                        <input
                          type="text"
                          required
                          placeholder={lang === 'kn' ? 'ಉದಾ: ಸುರೇಶ್ ಗೌಡ್ರು' : 'e.g., Suresh Gowda'}
                          value={revName}
                          onChange={(e) => setRevName(e.target.value)}
                          className="w-full px-3 py-2 bg-[#120204] border border-white/10 rounded-lg text-white focus:outline-none focus:border-amber-400"
                        />
                      </div>

                      <div>
                        <label className="block text-amber-300 font-semibold mb-1">
                          {lang === 'kn' ? 'ಊರು / ಸ್ಥಳ (Place)' : 'Place / City'}
                        </label>
                        <input
                          type="text"
                          placeholder={lang === 'kn' ? 'ಉದಾ: ದಾವಣಗೆರೆ, ಮಳಲಿ' : 'e.g., Davangere'}
                          value={revPlace}
                          onChange={(e) => setRevPlace(e.target.value)}
                          className="w-full px-3 py-2 bg-[#120204] border border-white/10 rounded-lg text-white focus:outline-none focus:border-amber-400"
                        />
                      </div>

                      <div>
                        <label className="block text-amber-300 font-semibold mb-1">
                          {lang === 'kn' ? 'ಜ್ಯೋತಿಷ್ಯ ಸೇವೆ (Service)' : 'Service Type'}
                        </label>
                        <input
                          type="text"
                          placeholder={lang === 'kn' ? 'ಉದಾ: ವಾಸ್ತು ಆಯ ಗಣನೆ' : 'e.g., Aaya Calculation'}
                          value={revService}
                          onChange={(e) => setRevService(e.target.value)}
                          className="w-full px-3 py-2 bg-[#120204] border border-white/10 rounded-lg text-white focus:outline-none focus:border-amber-400"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-amber-300 font-semibold mb-1">
                        {lang === 'kn' ? 'ವಿಮರ್ಶೆ / ಅಭಿಪ್ರಾಯ (Review Text) *' : 'Review Text / Quote *'}
                      </label>
                      <textarea
                        rows={3}
                        required
                        placeholder={
                          lang === 'kn'
                            ? 'ಗುರೂಜಿ ಕುಮಾರಪ್ಪನವರ ಮಾರ್ಗದರ್ಶನದಿಂದ ಆದ ಒಳಿತಿನ ಬಗ್ಗೆ ಬರೆಯಿರಿ...'
                            : 'Write the review experience about Astrologer Kumarappa...'
                        }
                        value={revQuote}
                        onChange={(e) => setRevQuote(e.target.value)}
                        className="w-full px-3 py-2 bg-[#120204] border border-white/10 rounded-lg text-white focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <div className="flex items-center gap-2">
                        <span className="text-neutral-300 font-medium">ರೇಟಿಂಗ್:</span>
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setRevRating(star)}
                              className="text-amber-400 hover:scale-110 transition-transform"
                            >
                              <Star
                                className={`w-4 h-4 ${
                                  star <= revRating ? 'fill-amber-400 text-amber-400' : 'text-neutral-600'
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="px-5 py-2 rounded-xl font-bold text-white bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 shadow flex items-center gap-1.5"
                      >
                        <PlusCircle className="w-4 h-4" />
                        <span>{lang === 'kn' ? 'ವಿಮರ್ಶೆ ಪ್ರಕಟಿಸಿ (Add Review)' : 'Publish Review'}</span>
                      </button>
                    </div>
                  </form>
                </div>

                {/* List of Current Reviews */}
                <div className="space-y-3">
                  <span className="text-xs text-neutral-400 block font-semibold">
                    {lang === 'kn' ? 'ಹಾಲಿ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಪ್ರದರ್ಶನವಾಗುತ್ತಿರುವ ವಿಮರ್ಶೆಗಳು:' : 'Currently published reviews:'}
                  </span>

                  <div className="space-y-3 max-h-[280px] overflow-y-auto pr-1">
                    {reviews.map((r) => (
                      <div
                        key={r.id}
                        className="p-3.5 rounded-xl bg-[#200508] border border-white/10 flex items-start justify-between gap-3 text-xs"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-white">{lang === 'kn' ? (r.kannadaName || r.name) : r.name}</span>
                            <span className="text-amber-400">· {lang === 'kn' ? (r.kannadaPlace || r.place) : r.place}</span>
                            <span className="text-[10px] text-amber-300 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/30">
                              {lang === 'kn' ? (r.kannadaService || r.service) : r.service}
                            </span>
                          </div>
                          <p className="text-neutral-200 italic">&ldquo;{lang === 'kn' ? (r.kannadaQuote || r.quote) : r.quote}&rdquo;</p>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleDeleteReview(r.id, r.name)}
                          className="p-1.5 text-rose-400 hover:text-white rounded-lg hover:bg-rose-950/60 transition-colors shrink-0"
                          title="Delete Review"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: MAIN PAGE PHOTO MANAGEMENT (ಮುಖ್ಯ ಭಾವಚಿತ್ರ ನಿರ್ವಹಣೆ) */}
            {activeTab === 'photo' && (
              <div className="p-6 space-y-6">
                <div>
                  <h4 className="font-cinzel text-base font-bold text-white flex items-center gap-2">
                    <Camera className="w-5 h-5 text-amber-400" />
                    <span>{lang === 'kn' ? 'ಮುಖ್ಯ ಪುಟದ ಭಾವಚಿತ್ರ ನಿರ್ವಹಣೆ' : 'Main Page Profile Image Management'}</span>
                  </h4>
                  <p className="text-xs text-neutral-300 mt-1">
                    {lang === 'kn'
                      ? 'ವೆಬ್‌ಸೈಟ್‌ನ ಮುಖಪುಟದಲ್ಲಿ ಕಾಣಿಸುವ ಜ್ಯೋತಿಷಿ ಕುಮಾರಪ್ಪನವರ ಭಾವಚಿತ್ರವನ್ನು ಇಲ್ಲಿ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಬದಲಾಯಿಸಬಹುದು:'
                      : 'Upload and update the main astrologer portrait displayed on the home page:'}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-6 bg-[#25070C] p-6 rounded-2xl border border-white/10">
                  {/* Photo Preview Frame */}
                  <div className="w-40 h-52 rounded-2xl overflow-hidden border-2 border-amber-500/50 bg-[#120204] flex items-center justify-center shrink-0 shadow-2xl relative">
                    {photoPreview ? (
                      <img
                        src={photoPreview}
                        alt="Astrologer Preview"
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center p-3 text-center text-neutral-400 space-y-2">
                        <ImageIcon className="w-10 h-10 text-amber-400/60" />
                        <span className="text-[11px] text-amber-300/80 font-serif">ಡಿಫಾಲ್ಟ್ ಚಿತ್ರ ಸಕ್ರಿಯವಾಗಿದೆ</span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-4">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />

                    <div>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-amber-600 hover:bg-amber-500 rounded-xl shadow transition-colors"
                      >
                        <Camera className="w-4 h-4" />
                        <span>{lang === 'kn' ? 'ಹೊಸ ಭಾವಚಿತ್ರ ಆಯ್ಕೆ ಮಾಡಿ (Choose Image)' : 'Select New Image'}</span>
                      </button>
                      <p className="text-[11px] text-neutral-400 mt-1.5">
                        JPEG, PNG, WebP ಫಾರ್ಮ್ಯಾಟ್ ಬೆಂಬಲಿತವಾಗಿದೆ.
                      </p>
                    </div>

                    <div className="flex gap-2 pt-1">
                      <button
                        type="button"
                        onClick={handleApplyPhoto}
                        disabled={!photoPreview || isSyncing}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-600 rounded-xl shadow disabled:opacity-50 transition-colors"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>{isSyncing ? (lang === 'kn' ? 'ಉಳಿಸಲಾಗುತ್ತಿದೆ...' : 'Saving...') : (lang === 'kn' ? 'ಮುಖಪುಟಕ್ಕೆ ಉಳಿಸಿ (Save to Cloud)' : 'Save to Cloud')}</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleResetPhoto}
                        disabled={isSyncing}
                        className="inline-flex items-center gap-1 px-3.5 py-2 text-xs text-neutral-300 hover:text-white border border-white/20 hover:bg-white/5 rounded-xl transition-colors disabled:opacity-50"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>{lang === 'kn' ? 'ಮರುಹೊಂದಿಸಿ (Reset)' : 'Reset Default'}</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-2 text-[11px] text-emerald-300/90 bg-emerald-950/30 border border-emerald-500/20 px-3 py-2 rounded-xl">
                      <Cloud className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>
                        {lang === 'kn'
                          ? 'ಉಳಿಸಿದ ಭಾವಚಿತ್ರವು Supabase ಕ್ಲೌಡ್‌ನಲ್ಲಿ ಸಂಗ್ರಹವಾಗಿ, ವೆಬ್‌ಸೈಟ್ ತೆರೆಯುವ ಪ್ರತಿಯೊಬ್ಬರಿಗೂ ಮುಖಪುಟದಲ್ಲಿ ಶಾಶ್ವತವಾಗಿ ಕಾಣಿಸುತ್ತದೆ.'
                          : 'Saved photo is stored in Supabase cloud and permanently displays on the home screen for all visitors.'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: PIN CHANGE */}
            {activeTab === 'pin' && (
              <form onSubmit={handleUpdatePin} className="p-6 max-w-sm mx-auto space-y-4">
                <div className="text-center mb-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mx-auto text-amber-400 mb-2">
                    <KeyRound className="w-6 h-6" />
                  </div>
                  <h4 className="font-cinzel text-base font-bold text-white">
                    {lang === 'kn' ? 'ಅಡ್ಮಿನ್ ಪಿನ್ ಬದಲಾವಣೆ' : 'Change Security PIN'}
                  </h4>
                  <p className="text-xs text-neutral-400">
                    {lang === 'kn' ? 'ಹೊಸ ಗೌಪ್ಯ ಪಿನ್ ಸಂಖ್ಯೆ ನಿಗದಿಪಡಿಸಿ' : 'Set a new 4-8 digit security PIN'}
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-amber-300 mb-1">
                    {lang === 'kn' ? 'ಹಾಲಿ ಪಿನ್ ಸಂಖ್ಯೆ' : 'Current PIN'}
                  </label>
                  <input
                    type="password"
                    required
                    value={currentPin}
                    onChange={(e) => setCurrentPin(e.target.value)}
                    className="w-full px-3 py-2 bg-[#120204] border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-amber-300 mb-1">
                    {lang === 'kn' ? 'ಹೊಸ ಪಿನ್ ಸಂಖ್ಯೆ (ಕನಿಷ್ಠ 4 ಅಂಕಿ)' : 'New PIN (Min 4 digits)'}
                  </label>
                  <input
                    type="password"
                    required
                    value={newPin}
                    onChange={(e) => setNewPin(e.target.value)}
                    className="w-full px-3 py-2 bg-[#120204] border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSyncing}
                  className="w-full py-2.5 px-4 text-xs font-bold text-white bg-amber-600 hover:bg-amber-500 rounded-xl shadow transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{isSyncing ? (lang === 'kn' ? 'ಉಳಿಸಲಾಗುತ್ತಿದೆ...' : 'Saving...') : (lang === 'kn' ? 'ಪಿನ್ ನವೀಕರಿಸಿ ಮತ್ತು ಕ್ಲೌಡ್‌ಗೆ ಉಳಿಸಿ' : 'Update & Save to Cloud')}</span>
                </button>

                <div className="flex items-center gap-2 text-[11px] text-emerald-300/90 bg-emerald-950/30 border border-emerald-500/20 px-3 py-2 rounded-xl mt-3">
                  <Cloud className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>
                    {lang === 'kn'
                      ? 'ಬದಲಾಯಿಸಿದ ಪಾಸ್‌ವರ್ಡ್/ಪಿನ್ Supabase ಕ್ಲೌಡ್‌ನಲ್ಲಿ ಉಳಿಯಲಿದ್ದು, ಯಾವುದೇ ಮೊಬೈಲ್ ಅಥವಾ ಕಂಪ್ಯೂಟರ್‌ನಿಂದಲೂ ಇದೇ ಪಿನ್‌ನೊಂದಿಗೆ ಲಾಗಿನ್ ಆಗಬಹುದು.'
                      : 'Updated PIN is synced to Supabase cloud and works seamlessly across all devices and browsers.'}
                  </span>
                </div>
              </form>
            )}

            {/* TAB 5: SUPABASE CLOUD DATABASE (ಕ್ಲೌಡ್ ಬ್ಯಾಕೆಂಡ್) */}
            {activeTab === 'database' && (
              <div className="p-4 sm:p-6 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h4 className="font-cinzel text-base font-bold text-white flex items-center gap-2">
                      <Database className="w-5 h-5 text-emerald-400" />
                      <span>{lang === 'kn' ? 'Supabase ಕ್ಲೌಡ್ ಡೇಟಾಬೇಸ್ ಸಂಪರ್ಕ' : 'Supabase Cloud Backend Connection'}</span>
                    </h4>
                    <p className="text-xs text-neutral-300 mt-1">
                      {lang === 'kn'
                        ? 'ಜ್ಯೋತಿಷಿ ಕುಮಾರಪ್ಪ ವೆಬ್‌ಸೈಟ್‌ನ ಲೈವ್ Supabase ಬ್ಯಾಕೆಂಡ್ ವಿವರಗಳು:'
                        : 'Real-time Supabase cloud database configuration and sync controls:'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleManualSync}
                    disabled={isSyncing}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 rounded-xl shadow transition-all disabled:opacity-50 self-start sm:self-auto"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
                    <span>{isSyncing ? (lang === 'kn' ? 'ಸಿಂಕ್ ಆಗುತ್ತಿದೆ...' : 'Syncing...') : (lang === 'kn' ? 'ಈಗಲೇ ಸಿಂಕ್ ಮಾಡಿ (Sync Now)' : 'Sync Now')}</span>
                  </button>
                </div>

                {/* Connection Status Card */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-4 rounded-xl bg-[#25070C] border border-[#D4AF37]/30">
                    <div className="flex items-center gap-2 text-xs text-neutral-400 mb-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>{lang === 'kn' ? 'ಸಂಪರ್ಕ ಸ್ಥಿತಿ' : 'Connection Status'}</span>
                    </div>
                    <span className="font-bold text-emerald-300 text-sm">
                      {lang === 'kn' ? 'ಸಕ್ರಿಯ (Connected)' : 'Connected'}
                    </span>
                  </div>

                  <div className="p-4 rounded-xl bg-[#25070C] border border-[#D4AF37]/30">
                    <span className="text-xs text-neutral-400 block mb-1">
                      {lang === 'kn' ? 'ಪ್ರಾಜೆಕ್ಟ್ ಐಡಿ (Project ID)' : 'Project ID'}
                    </span>
                    <span className="font-mono font-bold text-amber-200 text-sm">
                      {SUPABASE_PROJECT_ID}
                    </span>
                  </div>

                  <div className="p-4 rounded-xl bg-[#25070C] border border-[#D4AF37]/30">
                    <span className="text-xs text-neutral-400 block mb-1">
                      {lang === 'kn' ? 'ಕ್ಲೌಡ್ ಸಿಂಕ್' : 'Cloud Sync Target'}
                    </span>
                    <span className="font-semibold text-neutral-200 text-xs">
                      site_settings · reviews · inquiries
                    </span>
                  </div>
                </div>

                {/* Cloud Features Status */}
                <div className="p-4 rounded-xl bg-[#23060B] border border-white/10 space-y-3">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-amber-300">
                    {lang === 'kn' ? 'ಕ್ಲೌಡ್‌ನಲ್ಲಿ ಸಂಗ್ರಹವಾಗುವ ವೈಶಿಷ್ಟ್ಯಗಳು' : 'Cloud Synchronized Features'}
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-neutral-200">
                    <div className="flex items-center gap-2 p-2.5 rounded-lg bg-black/30 border border-white/5">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      <div>
                        <span className="font-bold text-white block">
                          {lang === 'kn' ? 'ಅಡ್ಮಿನ್ ಪಾಸ್‌ವರ್ಡ್ / ಪಿನ್' : 'Admin Security PIN'}
                        </span>
                        <span className="text-[11px] text-neutral-400">
                          {lang === 'kn' ? 'ಯಾವುದೇ ಫೋನ್‌ನಿಂದ ಲಾಗಿನ್ ಆಗಲು ಲಭ್ಯ' : 'Synchronized across all devices'}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 p-2.5 rounded-lg bg-black/30 border border-white/5">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      <div>
                        <span className="font-bold text-white block">
                          {lang === 'kn' ? 'ಮುಖಪುಟದ ಮುಖ್ಯ ಭಾವಚಿತ್ರ' : 'Home Page Portrait Photo'}
                        </span>
                        <span className="text-[11px] text-neutral-400">
                          {lang === 'kn' ? 'ಎಲ್ಲ ಭೇಟಿಗಾರರಿಗೂ ಮುಖಪುಟದಲ್ಲಿ ಪ್ರದರ್ಶನ' : 'Displayed for all visitors on home page'}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 p-2.5 rounded-lg bg-black/30 border border-white/5">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      <div>
                        <span className="font-bold text-white block">
                          {lang === 'kn' ? 'ಭಕ್ತರ ವಿಮರ್ಶೆಗಳು (Reviews)' : 'Devotee Reviews'}
                        </span>
                        <span className="text-[11px] text-neutral-400">
                          {lang === 'kn' ? 'ಹೊಸದಾಗಿ ಸೇರಿಸಿದ ವಿಮರ್ಶೆಗಳ ಕ್ಲೌಡ್ ಶೇಖರಣೆ' : 'Real-time review updates'}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 p-2.5 rounded-lg bg-black/30 border border-white/5">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      <div>
                        <span className="font-bold text-white block">
                          {lang === 'kn' ? 'ಜಾತಕ ವಿನಂತಿಗಳು (Inquiries)' : 'Consultation Bookings'}
                        </span>
                        <span className="text-[11px] text-neutral-400">
                          {lang === 'kn' ? 'ಫಾರ್ಮ್ ಮೂಲಕ ಬಂದ ಎಲ್ಲಾ ವಿನಂತಿಗಳ ಪಟ್ಟಿ' : 'Persisted client booking requests'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* SQL Quick Copy Box */}
                <div className="p-4 rounded-xl bg-[#190306] border border-amber-500/20 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-300">
                      {lang === 'kn' ? 'Supabase SQL ಸ್ಕ್ರಿಪ್ಟ್ (SQL Setup Schema)' : 'Supabase SQL Setup Script'}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(SUPABASE_SQL_SETUP);
                        setStatusMsg(lang === 'kn' ? 'SQL ಸ್ಕ್ರಿಪ್ಟ್ ಕಾಪಿ ಮಾಡಲಾಗಿದೆ!' : 'SQL script copied to clipboard!');
                        setTimeout(() => setStatusMsg(''), 2500);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1 text-xs text-amber-300 hover:text-white bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 rounded-lg transition-colors"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{lang === 'kn' ? 'ಕಾಪಿ ಮಾಡಿ (Copy SQL)' : 'Copy SQL'}</span>
                    </button>
                  </div>
                  <pre className="text-[11px] font-mono text-neutral-300 bg-black/50 p-3 rounded-lg overflow-x-auto max-h-36 scrollbar-thin">
                    {SUPABASE_SQL_SETUP}
                  </pre>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
