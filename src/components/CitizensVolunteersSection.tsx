import {useState} from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  Lock,
  MapPin,
  Shield,
  Smartphone,
  UserCheck,
} from 'lucide-react';
import {motion} from 'motion/react';
import {
  COPY,
  DispatchCase,
  IncidentCategory,
  Language,
} from '../data/content';
import {RescueMapWidget} from './RescueMapWidget';

interface CitizensVolunteersSectionProps {
  lang: Language;
  cases: DispatchCase[];
  onUpdateCaseStatus: (caseId: string, nextStatus: 'assigned' | 'resolved') => void;
  onReportClick: (category?: IncidentCategory) => void;
  onVolunteerClick: () => void;
}

export function CitizensVolunteersSection({
  lang,
  cases,
  onUpdateCaseStatus,
  onReportClick,
  onVolunteerClick,
}: CitizensVolunteersSectionProps) {
  const t = COPY[lang].citizensVolunteers;
  const [mockupTab, setMockupTab] = useState<'citizen' | 'volunteer'>('citizen');
  const [vetImgError, setVetImgError] = useState(false);

  const latestCase = cases[0];

  const getStatusMeta = (status: DispatchCase['status']) => {
    if (status === 'reported') {
      return {
        label: lang === 'en' ? 'Reported' : 'রিপোর্ট হয়েছে',
        colorClass: 'text-[#DC2626]',
        Icon: Clock,
      };
    }
    if (status === 'assigned') {
      return {
        label: lang === 'en' ? 'Assigned' : 'স্বেচ্ছাসেবক যুক্ত',
        colorClass: 'text-[#0F766E]',
        Icon: UserCheck,
      };
    }
    return {
      label: lang === 'en' ? 'Resolved' : 'সমাধান হয়েছে',
      colorClass: 'text-[#16A34A]',
      Icon: CheckCircle2,
    };
  };

  return (
    <section
      id="citizens-volunteers"
      className="bg-[#FFF7ED] py-16 sm:py-24 border-b border-neutral-200/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#0F766E]">{t.kicker}</p>
          <h2 className="mt-2 font-display text-balance text-3xl sm:text-4xl font-bold tracking-tight text-[#111827]">
            {t.title}
          </h2>
        </div>

        {/* Two-Column Layout */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Column: Citizen & Volunteer Benefits + Community Vet Story */}
          <div className="space-y-8 lg:col-span-6">
            {/* Citizens Block */}
            <motion.div
              initial={{opacity: 0, y: 12}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-40px'}}
              transition={{duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
              className="rounded-[22px] bg-white p-6 sm:p-7 shadow-xs border border-neutral-200/70"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-xl font-bold text-[#111827]">
                  {t.citizensHeading}
                </h3>
                <span className="text-xs font-semibold text-[#0F766E]">
                  {lang === 'en' ? 'Privacy First' : 'গোপনীয়তা সুরক্ষিত'}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-[#111827]/70">{t.citizensLead}</p>

              <ul className="mt-5 space-y-3">
                {t.citizenBenefits.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#111827]/85">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0F766E]/10 text-[#0F766E]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Volunteers Block */}
            <motion.div
              initial={{opacity: 0, y: 12}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-40px'}}
              transition={{duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1]}}
              className="rounded-[22px] bg-white p-6 sm:p-7 shadow-xs border border-neutral-200/70"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-xl font-bold text-[#111827]">
                  {t.volunteersHeading}
                </h3>
                <span className="text-xs font-semibold text-[#F97316]">
                  {lang === 'en' ? 'Verified Network' : 'যাচাইকৃত নেটওয়ার্ক'}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-[#111827]/70">{t.volunteersLead}</p>

              <ul className="mt-5 space-y-3">
                {t.volunteerBenefits.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#111827]/85">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F97316]/12 text-[#F97316]">
                      <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onVolunteerClick}
                  className="inline-flex items-center justify-center rounded-2xl bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#115E59] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2 min-h-[44px]"
                >
                  {t.volunteerCta}
                </button>
                <button
                  type="button"
                  onClick={() => onReportClick('injured')}
                  className="inline-flex items-center justify-center rounded-2xl border border-neutral-200 bg-[#F5F5F5] px-5 py-3 text-sm font-semibold text-[#111827] hover:bg-neutral-200/70 transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
                >
                  {t.reportCta}
                </button>
              </div>
            </motion.div>

            {/* Real-World Vet & Volunteer Image Card */}
            <div className="overflow-hidden rounded-[22px] bg-white p-2.5 shadow-xs border border-neutral-200/70">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-neutral-100">
                {!vetImgError ? (
                  <img
                    src="/src/assets/images/volunteer_rescue_van_1795920809131.jpg"
                    alt="Bangladeshi animal rescue responder caring for a rescued stray dog and ginger kitten inside a mobile rescue van in Dhaka"
                    referrerPolicy="no-referrer"
                    onError={() => setVetImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#0F766E]/10 p-6 text-sm text-[#0F766E] font-medium">
                    {t.vetPhotoCaption}
                  </div>
                )}
              </div>
              <p className="px-2 py-2.5 text-xs font-medium text-[#111827]/70">
                {t.vetPhotoCaption}
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Citizen & Volunteer Mobile Dashboard Mockup */}
          <motion.div
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-40px'}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6 lg:sticky lg:top-24"
          >
            <div className="mx-auto max-w-[440px] rounded-[28px] bg-[#111827] p-3.5 shadow-[0_24px_60px_-20px_rgba(17,24,39,0.3)]">
              {/* Phone Screen */}
              <div className="rounded-[22px] bg-white overflow-hidden">
                {/* Mockup App Header */}
                <div className="bg-[#0F766E] px-5 pt-5 pb-4 text-white">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Smartphone className="h-4 w-4 text-white/80" aria-hidden="true" />
                      <span className="font-display text-sm font-semibold">
                        PawGuard BD
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] text-white/85">
                      <Lock className="h-3 w-3" aria-hidden="true" />
                      {lang === 'en' ? 'Encrypted' : 'সুরক্ষিত'}
                    </span>
                  </div>

                  {/* Interactive Mode Switcher */}
                  <div
                    role="tablist"
                    aria-label="Mockup perspective"
                    className="mt-4 grid grid-cols-2 gap-1 rounded-xl bg-black/20 p-1"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={mockupTab === 'citizen'}
                      onClick={() => setMockupTab('citizen')}
                      className={`rounded-lg py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        mockupTab === 'citizen'
                          ? 'bg-white text-[#0F766E] shadow-xs'
                          : 'text-white/80 hover:text-white'
                      }`}
                    >
                      {t.mockup.citizenTab}
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={mockupTab === 'volunteer'}
                      onClick={() => setMockupTab('volunteer')}
                      className={`rounded-lg py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        mockupTab === 'volunteer'
                          ? 'bg-white text-[#0F766E] shadow-xs'
                          : 'text-white/80 hover:text-white'
                      }`}
                    >
                      {t.mockup.volunteerTab}
                    </button>
                  </div>
                </div>

                {/* Mockup Body */}
                <div className="p-5 space-y-4">
                  {mockupTab === 'citizen' ? (
                    <>
                      <div>
                        <h4 className="font-display text-sm font-bold text-[#111827]">
                          {t.mockup.citizenQuickTitle}
                        </h4>
                        <p className="mt-0.5 text-xs text-[#111827]/65">
                          {t.mockup.citizenQuickSubtitle}
                        </p>

                        <div className="mt-3 grid grid-cols-2 gap-2.5">
                          {(
                            [
                              {
                                cat: 'injured' as const,
                                en: 'Injured Stray',
                                bn: 'আহত প্রাণী',
                              },
                              {
                                cat: 'cruelty' as const,
                                en: 'Cruelty Case',
                                bn: 'নির্যাতন',
                              },
                              {
                                cat: 'poisoning' as const,
                                en: 'Poisoning Alert',
                                bn: 'বিষপ্রয়োগ',
                              },
                              {
                                cat: 'bite' as const,
                                en: 'Bite & Rabies Risk',
                                bn: 'কামড়ের ঝুঁকি',
                              },
                            ] as const
                          ).map((btn) => (
                            <button
                              key={btn.cat}
                              type="button"
                              onClick={() => onReportClick(btn.cat)}
                              className="rounded-2xl bg-[#F5F5F5] px-3.5 py-3 text-left text-xs font-semibold text-[#111827] hover:bg-[#FFF7ED] hover:text-[#F97316] border border-transparent hover:border-[#F97316]/30 transition-colors cursor-pointer"
                            >
                              {lang === 'en' ? btn.en : btn.bn}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Live Case Tracker Card inside Citizen View */}
                      {latestCase && (
                        <div className="rounded-2xl bg-[#FFF7ED] p-4 border border-[#F97316]/25">
                          <div className="flex items-center justify-between text-[11px] font-medium text-[#111827]/65">
                            <span>{t.mockup.citizenLiveLabel}</span>
                            <span className="font-mono tabular-nums text-[#111827]">
                              {latestCase.id}
                            </span>
                          </div>
                          <p className="mt-1.5 text-sm font-semibold text-[#111827]">
                            {lang === 'en' ? latestCase.titleEn : latestCase.titleBn}
                          </p>
                          <div className="mt-1 flex items-center gap-1.5 text-xs text-[#111827]/65">
                            <MapPin className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                            <span>
                              {lang === 'en' ? latestCase.areaEn : latestCase.areaBn}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>
                              {lang === 'en' ? latestCase.timeEn : latestCase.timeBn}
                            </span>
                          </div>

                          {/* 3-step Progress Bar */}
                          <div className="mt-4 grid grid-cols-3 gap-1.5">
                            <div className="h-1.5 rounded-full bg-[#0F766E]" />
                            <div
                              className={`h-1.5 rounded-full ${
                                latestCase.status === 'assigned' ||
                                latestCase.status === 'resolved'
                                  ? 'bg-[#0F766E]'
                                  : 'bg-neutral-200'
                              }`}
                            />
                            <div
                              className={`h-1.5 rounded-full ${
                                latestCase.status === 'resolved'
                                  ? 'bg-[#16A34A]'
                                  : 'bg-neutral-200'
                              }`}
                            />
                          </div>
                          <p className="mt-2 text-xs font-semibold text-[#0F766E]">
                            {lang === 'en'
                              ? latestCase.responderEn
                              : latestCase.responderBn}
                          </p>
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      <div className="flex items-center justify-between">
                        <h4 className="font-display text-sm font-bold text-[#111827]">
                          {t.mockup.volunteerQueueTitle}
                        </h4>
                        <span className="font-mono tabular-nums text-xs font-semibold text-[#0F766E]">
                          {cases.length} {lang === 'en' ? 'active' : 'সক্রিয়'}
                        </span>
                      </div>

                      <div className="space-y-3">
                        {cases.slice(0, 3).map((c) => {
                          const meta = getStatusMeta(c.status);
                          const StatusIcon = meta.Icon;

                          return (
                            <div
                              key={c.id}
                              className="rounded-2xl bg-[#F5F5F5] p-3.5 border border-neutral-200/70"
                            >
                              <div className="flex items-center justify-between gap-2 text-[11px]">
                                <span className="font-mono tabular-nums font-medium text-[#111827]/70">
                                  {c.id} · {lang === 'en' ? c.timeEn : c.timeBn}
                                </span>
                                <span
                                  className={`inline-flex items-center gap-1 font-semibold ${meta.colorClass}`}
                                >
                                  <StatusIcon className="h-3.5 w-3.5" aria-hidden="true" />
                                  {meta.label}
                                </span>
                              </div>

                              <p className="mt-1 text-xs font-semibold text-[#111827]">
                                {lang === 'en' ? c.titleEn : c.titleBn}
                              </p>
                              <p className="mt-0.5 text-[11px] text-[#111827]/65">
                                {lang === 'en' ? c.areaEn : c.areaBn}
                              </p>

                              <div className="mt-2.5 flex items-center justify-between gap-2">
                                <span className="text-[11px] text-[#111827]/65 truncate">
                                  {lang === 'en' ? c.responderEn : c.responderBn}
                                </span>

                                {c.status === 'reported' && (
                                  <button
                                    type="button"
                                    onClick={() => onUpdateCaseStatus(c.id, 'assigned')}
                                    className="rounded-xl bg-[#F97316] px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-[#EA580C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                                  >
                                    {t.mockup.acceptBtn}
                                  </button>
                                )}
                                {c.status === 'assigned' && (
                                  <button
                                    type="button"
                                    onClick={() => onUpdateCaseStatus(c.id, 'resolved')}
                                    className="rounded-xl bg-[#0F766E] px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-[#115E59] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                                  >
                                    {t.mockup.advanceBtn}
                                  </button>
                                )}
                                {c.status === 'resolved' && (
                                  <span className="text-[11px] font-semibold text-[#16A34A] whitespace-nowrap">
                                    {t.mockup.resolvedBadge}
                                  </span>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Mini Interactive Rescue Map */}
        <RescueMapWidget
          lang={lang}
          cases={cases}
          onUpdateCaseStatus={onUpdateCaseStatus}
        />
      </div>
    </section>
  );
}
