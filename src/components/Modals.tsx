import React, {useEffect, useState} from 'react';
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  Lock,
  MapPin,
  Phone,
  ShieldCheck,
  Stethoscope,
  X,
} from 'lucide-react';
import {
  BD_NEIGHBORHOODS,
  DispatchCase,
  IncidentCategory,
  Language,
} from '../data/content';

interface ModalShellProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

function ModalShell({open, onClose, title, children}: ModalShellProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/55 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[24px] bg-white p-6 sm:p-7 shadow-xl border border-neutral-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-xl font-bold text-[#111827] leading-snug">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F5F5F5] text-[#111827]/75 hover:bg-neutral-200 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-5">{children}</div>
      </div>
    </div>
  );
}

/* 1. Incident Report Modal */
interface ReportModalProps {
  open: boolean;
  lang: Language;
  initialCategory: IncidentCategory;
  onClose: () => void;
  onSubmitCase: (newCase: DispatchCase) => void;
}

export function ReportIncidentModal({
  open,
  lang,
  initialCategory,
  onClose,
  onSubmitCase,
}: ReportModalProps) {
  const [category, setCategory] = useState<IncidentCategory>(initialCategory);
  const [animalType, setAnimalType] = useState<'dog' | 'cat'>('dog');
  const [areaIndex, setAreaIndex] = useState(0);
  const [streetLandmark, setStreetLandmark] = useState('');
  const [notes, setNotes] = useState('');
  const [anonymous, setAnonymous] = useState(true);
  const [phone, setPhone] = useState('');
  const [photoName, setPhotoName] = useState<string | null>(null);
  const [pinCoords, setPinCoords] = useState({x: 52, y: 44});
  const [error, setError] = useState('');
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setCategory(initialCategory);
      setError('');
      setSubmittedId(null);
    }
  }, [open, initialCategory]);

  const categories: {id: IncidentCategory; en: string; bn: string}[] = [
    {id: 'injured', en: 'Injured Stray', bn: 'আহত পথপ্রাণী'},
    {id: 'cruelty', en: 'Animal Cruelty', bn: 'প্রাণী নির্যাতন'},
    {id: 'poisoning', en: 'Poisoning Threat', bn: 'বিষপ্রয়োগ ঝুঁকি'},
    {id: 'bite', en: 'Dog/Cat Bite Risk', bn: 'কামড় ও জলাতঙ্ক ঝুঁকি'},
    {id: 'abandonment', en: 'Abandonment', bn: 'পরিত্যাগ'},
  ];

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(10, Math.min(90, Math.round(((e.clientX - rect.left) / rect.width) * 100)));
    const y = Math.max(15, Math.min(85, Math.round(((e.clientY - rect.top) / rect.height) * 100)));
    setPinCoords({x, y});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!streetLandmark.trim()) {
      setError(
        lang === 'en'
          ? 'Please enter a road number, block, or nearby landmark.'
          : 'অনুগ্রহ করে রাস্তার নম্বর, ব্লক বা কাছের কোনো চিহ্ন উল্লেখ করুন।'
      );
      return;
    }
    if (!anonymous && phone.trim() && !/^(\+?88)?01[3-9]\d{8}$/.test(phone.trim())) {
      setError(
        lang === 'en'
          ? 'Enter a valid Bangladesh phone number (e.g., 017XXXXXXXX).'
          : 'সঠিক বাংলাদেশি মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX)।'
      );
      return;
    }

    const generatedId = `PG-${Math.floor(2410 + Math.random() * 580)}`;
    const selectedArea = BD_NEIGHBORHOODS[areaIndex];
    const selectedCat = categories.find((c) => c.id === category)!;

    const latOffset = (50 - pinCoords.y) * 0.00025;
    const lngOffset = (pinCoords.x - 50) * 0.00025;

    onSubmitCase({
      id: generatedId,
      category,
      titleEn: `${selectedCat.en} · ${streetLandmark.trim()}`,
      titleBn: `${selectedCat.bn} · ${streetLandmark.trim()}`,
      areaEn: selectedArea.en,
      areaBn: selectedArea.bn,
      timeEn: 'Just now',
      timeBn: 'এইমাত্র',
      status: 'reported',
      responderEn: 'Alerting nearby verified volunteers',
      responderBn: 'নিকটস্থ স্বেচ্ছাসেবকদের সতর্ক করা হচ্ছে',
      lat: Number((selectedArea.lat + latOffset).toFixed(4)),
      lng: Number((selectedArea.lng + lngOffset).toFixed(4)),
    });

    setSubmittedId(generatedId);
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title={lang === 'en' ? 'Report an Incident' : 'ঘটনা রিপোর্ট করুন'}
    >
      {submittedId ? (
        <div className="space-y-4 py-2 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#16A34A]/12 text-[#16A34A]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h4 className="font-display text-lg font-bold text-[#111827]">
            {lang === 'en' ? 'Report Received & Dispatched' : 'রিপোর্ট গৃহীত ও পাঠানো হয়েছে'}
          </h4>
          <p className="text-sm text-[#111827]/75">
            {lang === 'en'
              ? 'Local verified volunteers and nearby partner clinics have been notified.'
              : 'এলাকার যাচাইকৃত স্বেচ্ছাসেবক ও নিকটস্থ ভেট ক্লিনিকে বার্তা পাঠানো হয়েছে।'}
          </p>
          <div className="rounded-2xl bg-[#FFF7ED] p-4 border border-[#F97316]/30">
            <p className="text-xs text-[#111827]/65">
              {lang === 'en' ? 'Case Tracking ID' : 'কেস ট্র্যাকিং আইডি'}
            </p>
            <p className="mt-1 font-mono tabular-nums text-xl font-bold text-[#0F766E]">
              {submittedId}
            </p>
            <p className="mt-1 text-xs text-[#111827]/65">
              {anonymous
                ? lang === 'en'
                  ? 'Identity protected (Anonymous mode active)'
                  : 'আপনার পরিচয় সম্পূর্ণ গোপন রাখা হয়েছে'
                : lang === 'en'
                  ? 'Follow-up updates enabled'
                  : 'ফলো-আপ আপডেট চালু আছে'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-2xl bg-[#0F766E] py-3 text-sm font-semibold text-white hover:bg-[#115E59] transition-colors cursor-pointer"
          >
            {lang === 'en' ? 'View in Live Tracker' : 'লাইভ ট্র্যাকারে দেখুন'}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Incident Type */}
          <div>
            <label className="block text-xs font-semibold text-[#111827]/80 mb-2">
              {lang === 'en' ? 'What happened?' : 'কী ধরনের ঘটনা?'}
            </label>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`rounded-xl px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    category === cat.id
                      ? 'bg-[#F97316] text-white'
                      : 'bg-[#F5F5F5] text-[#111827]/80 hover:bg-neutral-200'
                  }`}
                >
                  {lang === 'en' ? cat.en : cat.bn}
                </button>
              ))}
            </div>
          </div>

          {/* Animal & Area */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#111827]/80 mb-1.5">
                {lang === 'en' ? 'Animal' : 'প্রাণী'}
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(['dog', 'cat'] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setAnimalType(type)}
                    className={`rounded-xl py-2.5 text-xs font-semibold border transition-colors cursor-pointer ${
                      animalType === type
                        ? 'border-[#0F766E] bg-[#0F766E]/10 text-[#0F766E]'
                        : 'border-neutral-200 bg-white text-[#111827]/75'
                    }`}
                  >
                    {type === 'dog'
                      ? lang === 'en'
                        ? 'Stray Dog'
                        : 'পথকুকুর'
                      : lang === 'en'
                        ? 'Stray Cat'
                        : 'পথবিড়াল'}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="report-area"
                className="block text-xs font-semibold text-[#111827]/80 mb-1.5"
              >
                {lang === 'en' ? 'City / Area' : 'শহর / এলাকা'}
              </label>
              <select
                id="report-area"
                value={areaIndex}
                onChange={(e) => setAreaIndex(Number(e.target.value))}
                className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-xs font-medium text-[#111827] focus:border-[#0F766E] focus:outline-none"
              >
                {BD_NEIGHBORHOODS.map((n, idx) => (
                  <option key={n.en} value={idx}>
                    {lang === 'en' ? n.en : n.bn}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Interactive GPS Pin Drop */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-[#111827]/80">
                {lang === 'en'
                  ? 'Tap map to pin exact spot'
                  : 'সঠিক অবস্থান পিন করতে ম্যাপে ট্যাপ করুন'}
              </label>
              <span className="font-mono tabular-nums text-[11px] text-[#0F766E]">
                23.{74 + Math.round(pinCoords.y / 10)}°N, 90.{37 + Math.round(pinCoords.x / 10)}°E
              </span>
            </div>
            <div
              onClick={handleMapClick}
              role="button"
              tabIndex={0}
              aria-label="Pin incident location on area map"
              className="relative h-28 w-full overflow-hidden rounded-2xl bg-[#FFF7ED] border border-neutral-200 cursor-crosshair"
            >
              {/* Subtle Street Grid Lines */}
              <svg
                className="absolute inset-0 h-full w-full opacity-40"
                aria-hidden="true"
              >
                <defs>
                  <pattern
                    id="grid"
                    width="32"
                    height="32"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 32 0 L 0 0 0 32"
                      fill="none"
                      stroke="#0F766E"
                      strokeWidth="0.6"
                    />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
              <div
                style={{left: `${pinCoords.x}%`, top: `${pinCoords.y}%`}}
                className="absolute -translate-x-1/2 -translate-y-1/2"
              >
                <span className="animate-map-ring absolute -inset-2 rounded-full bg-[#F97316]/35" />
                <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-[#F97316] text-white shadow-md">
                  <MapPin className="h-4 w-4" />
                </span>
              </div>
            </div>
          </div>

          {/* Landmark Input */}
          <div>
            <label
              htmlFor="report-landmark"
              className="block text-xs font-semibold text-[#111827]/80 mb-1.5"
            >
              {lang === 'en' ? 'Road / Landmark *' : 'রাস্তা / কাছের পরিচিত স্থান *'}
            </label>
            <input
              id="report-landmark"
              type="text"
              value={streetLandmark}
              onChange={(e) => {
                setStreetLandmark(e.target.value);
                if (error) setError('');
              }}
              placeholder={
                lang === 'en'
                  ? 'e.g., Opposite Road 27 Mosque Gate'
                  : 'যেমন: রোড ২৭ মসজিদের গেটের বিপরীতে'
              }
              className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#111827]/40 focus:border-[#0F766E] focus:outline-none"
            />
          </div>

          {/* Photo Attachment + Notes */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#111827]/80 mb-1.5">
                {lang === 'en' ? 'Photo / Video Evidence' : 'ছবি / ভিডিও'}
              </label>
              <label className="flex items-center gap-2 rounded-xl border border-dashed border-neutral-300 bg-[#F5F5F5]/70 px-3 py-2.5 text-xs text-[#111827]/75 hover:border-[#0F766E] cursor-pointer">
                <Camera className="h-4 w-4 text-[#0F766E] shrink-0" />
                <span className="truncate">
                  {photoName ||
                    (lang === 'en' ? 'Attach photo/video' : 'ছবি বা ভিডিও যোগ করুন')}
                </span>
                <input
                  type="file"
                  accept="image/*,video/*"
                  className="sr-only"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) setPhotoName(file.name);
                  }}
                />
              </label>
            </div>

            <div>
              <label
                htmlFor="report-notes"
                className="block text-xs font-semibold text-[#111827]/80 mb-1.5"
              >
                {lang === 'en' ? 'Short Note (Optional)' : 'সংক্ষিপ্ত বিবরণ (ঐচ্ছিক)'}
              </label>
              <input
                id="report-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={
                  lang === 'en' ? 'Limping back leg, calm' : 'পিছনের পায়ে আঘাত, শান্ত আছে'
                }
                className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-xs text-[#111827] placeholder:text-[#111827]/40 focus:border-[#0F766E] focus:outline-none"
              />
            </div>
          </div>

          {/* Privacy Protection Toggle */}
          <div className="rounded-2xl bg-[#F5F5F5] p-3.5">
            <label className="flex items-center justify-between gap-3 cursor-pointer">
              <div className="flex items-center gap-2.5">
                <Lock className="h-4 w-4 text-[#0F766E] shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-[#111827]">
                    {lang === 'en'
                      ? 'Submit Anonymously (Recommended)'
                      : 'পরিচয় গোপন রেখে রিপোর্ট করুন'}
                  </p>
                  <p className="text-[11px] text-[#111827]/65">
                    {lang === 'en'
                      ? 'Your identity is never shown publicly.'
                      : 'আপনার নাম বা নম্বর কখনোই প্রকাশ করা হবে না।'}
                  </p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={anonymous}
                onChange={(e) => setAnonymous(e.target.checked)}
                className="h-4 w-4 accent-[#0F766E]"
              />
            </label>

            {!anonymous && (
              <div className="mt-3">
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="017XXXXXXXX"
                  className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-2 text-xs text-[#111827] focus:border-[#0F766E] focus:outline-none"
                />
              </div>
            )}
          </div>

          {error && (
            <p className="flex items-center gap-1.5 text-xs font-medium text-[#DC2626]">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
              <span>{error}</span>
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-2xl bg-[#F97316] py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#EA580C] active:scale-[0.99] transition-all cursor-pointer"
          >
            {lang === 'en' ? 'Submit Protected Report' : 'সুরক্ষিত রিপোর্ট পাঠান'}
          </button>
        </form>
      )}
    </ModalShell>
  );
}

/* 2. Volunteer Signup Modal */
interface VolunteerModalProps {
  open: boolean;
  lang: Language;
  onClose: () => void;
}

export function VolunteerModal({open, lang, onClose}: VolunteerModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('rescuer');
  const [zone, setZone] = useState(BD_NEIGHBORHOODS[0].en);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setError('');
      setSubmitted(false);
    }
  }, [open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^(\+?88)?01[3-9]\d{8}$/.test(phone.trim())) {
      setError(
        lang === 'en'
          ? 'Please enter your name and a valid BD phone number (01XXXXXXXXX).'
          : 'অনুগ্রহ করে আপনার নাম এবং সঠিক মোবাইল নম্বর (01XXXXXXXXX) দিন।'
      );
      return;
    }
    setSubmitted(true);
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title={lang === 'en' ? 'Become a PawGuard Volunteer' : 'PawGuard স্বেচ্ছাসেবক হোন'}
    >
      {submitted ? (
        <div className="space-y-4 py-2 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0F766E]/12 text-[#0F766E]">
            <ShieldCheck className="h-8 w-8" />
          </div>
          <h4 className="font-display text-lg font-bold text-[#111827]">
            {lang === 'en' ? 'Application Received' : 'আবেদন গৃহীত হয়েছে'}
          </h4>
          <p className="text-sm text-[#111827]/75">
            {lang === 'en'
              ? `Thank you, ${name}. Our ${zone} coordinator will verify your profile within 24 hours.`
              : `ধন্যবাদ, ${name}। আমাদের ${zone} সমন্বয়কারী ২৪ ঘণ্টার মধ্যে আপনার সাথে যোগাযোগ করবেন।`}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-2xl bg-[#0F766E] py-3 text-sm font-semibold text-white hover:bg-[#115E59] transition-colors cursor-pointer"
          >
            {lang === 'en' ? 'Done' : 'সম্পন্ন'}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <p className="text-xs text-[#111827]/70 leading-relaxed">
            {lang === 'en'
              ? 'Join verified local responders, student rescue teams, and foster caregivers across Bangladesh.'
              : 'বাংলাদেশজুড়ে যাচাইকৃত স্থানীয় উদ্ধারকর্মী, ছাত্র-ছাত্রী ও ফস্টার কেয়ার টিমে যুক্ত হোন।'}
          </p>

          <div>
            <label
              htmlFor="vol-name"
              className="block text-xs font-semibold text-[#111827]/80 mb-1"
            >
              {lang === 'en' ? 'Full Name *' : 'পূর্ণ নাম *'}
            </label>
            <input
              id="vol-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={lang === 'en' ? 'e.g., Tasnim Rahman' : 'যেমন: তাসনিম রহমান'}
              className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm focus:border-[#0F766E] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="vol-phone"
                className="block text-xs font-semibold text-[#111827]/80 mb-1"
              >
                {lang === 'en' ? 'Mobile Number *' : 'মোবাইল নম্বর *'}
              </label>
              <input
                id="vol-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="017XXXXXXXX"
                className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm focus:border-[#0F766E] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="vol-zone"
                className="block text-xs font-semibold text-[#111827]/80 mb-1"
              >
                {lang === 'en' ? 'Preferred Zone' : 'পছন্দের এলাকা'}
              </label>
              <select
                id="vol-zone"
                value={zone}
                onChange={(e) => setZone(e.target.value)}
                className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-xs font-medium focus:border-[#0F766E] focus:outline-none"
              >
                {BD_NEIGHBORHOODS.map((n) => (
                  <option key={n.en} value={n.en}>
                    {lang === 'en' ? n.en : n.bn}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="vol-role"
              className="block text-xs font-semibold text-[#111827]/80 mb-1"
            >
              {lang === 'en' ? 'How can you help?' : 'আপনি কীভাবে সাহায্য করতে চান?'}
            </label>
            <select
              id="vol-role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-xs font-medium focus:border-[#0F766E] focus:outline-none"
            >
              <option value="rescuer">
                {lang === 'en' ? 'Field Rescue & Transport' : 'মাঠপর্যায়ে উদ্ধার ও পরিবহন'}
              </option>
              <option value="vet">
                {lang === 'en' ? 'Veterinarian / Vet Student' : 'ভেটেরিনারি ডাক্তার / শিক্ষার্থী'}
              </option>
              <option value="foster">
                {lang === 'en' ? 'Temporary Foster Care' : 'সাময়িক ফস্টার কেয়ার'}
              </option>
              <option value="coordinator">
                {lang === 'en' ? 'Community Alert Verification' : 'রিপোর্ট যাচাই ও সমন্বয়'}
              </option>
            </select>
          </div>

          {error && <p className="text-xs font-medium text-[#DC2626]">{error}</p>}

          <button
            type="submit"
            className="w-full rounded-2xl bg-[#0F766E] py-3.5 text-sm font-semibold text-white hover:bg-[#115E59] transition-colors cursor-pointer"
          >
            {lang === 'en' ? 'Join Volunteer Network' : 'স্বেচ্ছাসেবক হিসেবে যুক্ত হোন'}
          </button>
        </form>
      )}
    </ModalShell>
  );
}

/* 3. Partner With Us Modal */
interface PartnerModalProps {
  open: boolean;
  lang: Language;
  onClose: () => void;
}

export function PartnerModal({open, lang, onClose}: PartnerModalProps) {
  const [orgName, setOrgName] = useState('');
  const [email, setEmail] = useState('');
  const [orgType, setOrgType] = useState('vet');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setError('');
      setSubmitted(false);
    }
  }, [open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orgName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(
        lang === 'en'
          ? 'Please provide your organization name and a valid email address.'
          : 'অনুগ্রহ করে প্রতিষ্ঠানের নাম এবং সঠিক ইমেইল ঠিকানা দিন।'
      );
      return;
    }
    setSubmitted(true);
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title={lang === 'en' ? 'Partner With PawGuard BD' : 'PawGuard BD-এর পার্টনার হোন'}
    >
      {submitted ? (
        <div className="space-y-4 py-2 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#16A34A]/12 text-[#16A34A]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h4 className="font-display text-lg font-bold text-[#111827]">
            {lang === 'en' ? 'Partnership Inquiry Sent' : 'পার্টনারশিপ অনুরোধ পাঠানো হয়েছে'}
          </h4>
          <p className="text-sm text-[#111827]/75">
            {lang === 'en'
              ? `We have received ${orgName}'s details and will reach out to ${email}.`
              : `${orgName}-এর তথ্য গৃহীত হয়েছে। আমরা শীঘ্রই ${email} ঠিকানায় যোগাযোগ করব।`}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-2xl bg-[#0F766E] py-3 text-sm font-semibold text-white hover:bg-[#115E59] transition-colors cursor-pointer"
          >
            {lang === 'en' ? 'Close' : 'বন্ধ করুন'}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <p className="text-xs text-[#111827]/70 leading-relaxed">
            {lang === 'en'
              ? 'We collaborate with veterinary clinics, animal welfare NGOs, university clubs, and municipal bodies across Bangladesh.'
              : 'আমরা সারা বাংলাদেশের ভেট ক্লিনিক, প্রাণী কল্যাণ এনজিও, বিশ্ববিদ্যালয় ক্লাব ও সিটি কর্পোরেশনের সাথে কাজ করি।'}
          </p>

          <div>
            <label
              htmlFor="partner-org"
              className="block text-xs font-semibold text-[#111827]/80 mb-1"
            >
              {lang === 'en' ? 'Organization / Clinic Name *' : 'প্রতিষ্ঠান / ক্লিনিকের নাম *'}
            </label>
            <input
              id="partner-org"
              type="text"
              value={orgName}
              onChange={(e) => setOrgName(e.target.value)}
              placeholder={
                lang === 'en' ? 'e.g., Care & Cure Vet Clinic' : 'যেমন: কেয়ার অ্যান্ড কিউর ভেট ক্লিনিক'
              }
              className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm focus:border-[#0F766E] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="partner-type"
              className="block text-xs font-semibold text-[#111827]/80 mb-1"
            >
              {lang === 'en' ? 'Partnership Type' : 'পার্টনারশিপের ধরন'}
            </label>
            <select
              id="partner-type"
              value={orgType}
              onChange={(e) => setOrgType(e.target.value)}
              className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-2.5 text-xs font-medium focus:border-[#0F766E] focus:outline-none"
            >
              <option value="vet">
                {lang === 'en' ? 'Veterinary Clinic / Hospital' : 'ভেটেরিনারি ক্লিনিক / হাসপাতাল'}
              </option>
              <option value="ngo">
                {lang === 'en' ? 'Animal Welfare NGO' : 'প্রাণী কল্যাণ এনজিও'}
              </option>
              <option value="campus">
                {lang === 'en' ? 'University Welfare Club' : 'বিশ্ববিদ্যালয় ওয়েলফেয়ার ক্লাব'}
              </option>
              <option value="civic">
                {lang === 'en' ? 'City / Civic Sponsor' : 'সিটি / কর্পোরেট স্পনসর'}
              </option>
            </select>
          </div>

          <div>
            <label
              htmlFor="partner-email"
              className="block text-xs font-semibold text-[#111827]/80 mb-1"
            >
              {lang === 'en' ? 'Official Email *' : 'অফিসিয়াল ইমেইল *'}
            </label>
            <input
              id="partner-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="contact@organization.org"
              className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm focus:border-[#0F766E] focus:outline-none"
            />
          </div>

          {error && <p className="text-xs font-medium text-[#DC2626]">{error}</p>}

          <button
            type="submit"
            className="w-full rounded-2xl bg-[#0F766E] py-3.5 text-sm font-semibold text-white hover:bg-[#115E59] transition-colors cursor-pointer"
          >
            {lang === 'en' ? 'Submit Partnership Request' : 'অনুরোধ পাঠান'}
          </button>
        </form>
      )}
    </ModalShell>
  );
}

/* 4. Bite First-Aid & Footer Info Modal */
export type InfoModalTopic = 'bite' | 'about' | 'privacy' | 'contact' | null;

interface InfoModalProps {
  topic: InfoModalTopic;
  lang: Language;
  onClose: () => void;
  onReportBite: () => void;
}

export function InfoModal({topic, lang, onClose, onReportBite}: InfoModalProps) {
  if (!topic) return null;

  const titles: Record<Exclude<InfoModalTopic, null>, string> = {
    bite:
      lang === 'en'
        ? 'Dog & Cat Bite First-Aid Guidance'
        : 'কুকুর বা বিড়ালের কামড়ে প্রাথমিক চিকিৎসা',
    about: lang === 'en' ? 'About PawGuard BD' : 'PawGuard BD সম্পর্কে',
    privacy: lang === 'en' ? 'Privacy & Reporter Protection' : 'গোপনীয়তা ও নিরাপত্তা নীতি',
    contact: lang === 'en' ? 'Contact & Emergency Desk' : 'যোগাযোগ ও সহায়তা ডেস্ক',
  };

  return (
    <ModalShell open={Boolean(topic)} onClose={onClose} title={titles[topic]}>
      {topic === 'bite' && (
        <div className="space-y-4 text-sm text-[#111827]/80">
          <div className="flex items-start gap-3 rounded-2xl bg-[#FFF7ED] p-4 border border-[#F97316]/30">
            <Stethoscope className="h-5 w-5 text-[#F97316] shrink-0 mt-0.5" />
            <p className="text-xs leading-relaxed">
              {lang === 'en'
                ? 'Immediate proper wound washing reduces rabies risk dramatically. Do not panic and do not harm the animal—observe safely from a distance.'
                : 'তাৎক্ষণিক সঠিকভাবে ক্ষতস্থান ধুলে জলাতঙ্কের ঝুঁকি অনেক কমে। আতঙ্কিত হবেন না এবং প্রাণীটিকে আঘাত করবেন না।'}
            </p>
          </div>
          <ol className="space-y-2.5 text-xs sm:text-sm list-decimal pl-5">
            <li>
              {lang === 'en'
                ? 'Wash the wound continuously for 15 minutes with running tap water and soap.'
                : 'প্রবাহিত পানি ও সাবান দিয়ে টানা ১৫ মিনিট ক্ষতস্থান ভালোভাবে ধুয়ে নিন।'}
            </li>
            <li>
              {lang === 'en'
                ? 'Apply povidone-iodine or antiseptic if available. Never apply chili powder, turmeric, or oil.'
                : 'অ্যান্টিসেপটিক বা আয়োডিন লাগান। মরিচের গুঁড়া, হলুদ, চুন বা তেল কখনোই লাগাবেন না।'}
            </li>
            <li>
              {lang === 'en'
                ? 'Visit the nearest government Sadar Hospital or Infectious Disease Hospital (Mohakhali, Dhaka) for anti-rabies PEP vaccination.'
                : 'দ্রুত নিকটস্থ সরকারি সদর হাসপাতাল বা মহাখালী সংক্রামক ব্যাধি হাসপাতালে গিয়ে জলাতঙ্ক প্রতিরোধী টিকা (PEP) নিন।'}
            </li>
          </ol>
          <button
            type="button"
            onClick={() => {
              onClose();
              onReportBite();
            }}
            className="w-full rounded-2xl bg-[#F97316] py-3 text-sm font-semibold text-white hover:bg-[#EA580C] transition-colors cursor-pointer"
          >
            {lang === 'en'
              ? 'Report Bite Incident for Community Alert'
              : 'এলাকায় সতর্কতার জন্য ঘটনা রিপোর্ট করুন'}
          </button>
        </div>
      )}

      {topic === 'about' && (
        <div className="space-y-3 text-sm text-[#111827]/80 leading-relaxed">
          <p>
            {lang === 'en'
              ? 'PawGuard BD is a Bangladesh-based civic-tech initiative connecting concerned citizens with verified local animal rescue volunteers, veterinary clinics, and welfare organizations.'
              : 'PawGuard BD হলো একটি বাংলাদেশ-ভিত্তিক নাগরিক প্রযুক্তি উদ্যোগ, যা সচেতন নাগরিকদের সাথে যাচাইকৃত স্থানীয় উদ্ধারকর্মী, ভেটেরিনারি ক্লিনিক এবং প্রাণী কল্যাণ সংস্থার সংযোগ ঘটায়।'}
          </p>
          <p>
            {lang === 'en'
              ? 'Aligned with humane stray management and the Bangladesh Animal Welfare Act 2019, our goal is safer streets for both people and community animals.'
              : 'বাংলাদেশ প্রাণিকল্যাণ আইন ২০১৯ এবং মানবিক স্ট্রে-ব্যবস্থাপনার সাথে সামঞ্জস্য রেখে মানুষ ও পথপ্রাণীদের জন্য নিরাপদ পরিবেশ তৈরি করাই আমাদের লক্ষ্য।'}
          </p>
        </div>
      )}

      {topic === 'privacy' && (
        <div className="space-y-3 text-sm text-[#111827]/80 leading-relaxed">
          <p>
            {lang === 'en'
              ? 'Citizens can submit cruelty, poisoning, or injury reports completely anonymously. Reporter phone numbers are optional and strictly hidden from public feeds.'
              : 'নাগরিকরা সম্পূর্ণভাবে পরিচয় গোপন রেখে নির্যাতন, বিষপ্রয়োগ বা আঘাতের রিপোর্ট করতে পারেন। মোবাইল নম্বর ঐচ্ছিক এবং জনসম্মুখে কখনোই প্রকাশ করা হয় না।'}
          </p>
          <p>
            {lang === 'en'
              ? 'GPS pins are shared only with verified rescuers and veterinary dispatch partners to help locate the animal quickly.'
              : 'শুধুমাত্র প্রাণীটিকে দ্রুত খুঁজে পেতে যাচাইকৃত উদ্ধারকর্মী ও ভেটেরিনারি পার্টনারদের সাথে লোকেশন পিন শেয়ার করা হয়।'}
          </p>
        </div>
      )}

      {topic === 'contact' && (
        <div className="space-y-4 text-sm text-[#111827]/80">
          <div className="rounded-2xl bg-[#F5F5F5] p-4 space-y-2.5">
            <div className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-[#0F766E]" />
              <span className="font-semibold text-[#111827] tabular-nums">
                +880 1700-000911
              </span>
            </div>
            <p className="text-xs text-[#111827]/70">
              {lang === 'en'
                ? 'Rescue Coordination Desk (Dhaka, Chattogram, Sylhet) · 24/7 Emergency Triage'
                : 'উদ্ধার সমন্বয় ডেস্ক (ঢাকা, চট্টগ্রাম, সিলেট) · ২৪/৭ জরুরি সহায়তা'}
            </p>
          </div>
          <p className="text-xs text-[#111827]/70">
            Email: <span className="font-semibold text-[#0F766E]">help@pawguardbd.org</span>
          </p>
        </div>
      )}
    </ModalShell>
  );
}
