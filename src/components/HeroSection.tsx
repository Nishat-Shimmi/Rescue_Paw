import {useEffect, useState} from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import {motion} from 'motion/react';
import {COPY, Language} from '../data/content';

interface HeroSectionProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onReportClick: () => void;
  onVolunteerClick: () => void;
}

export function HeroSection({
  lang,
  onLanguageChange,
  onReportClick,
  onVolunteerClick,
}: HeroSectionProps) {
  const t = COPY[lang].hero;
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveCardIndex((prev) => (prev + 1) % 3);
    }, 3400);
    return () => window.clearInterval(timer);
  }, []);

  const toneStyles = {
    alert: {
      icon: AlertCircle,
      iconColor: 'text-[#DC2626]',
      iconBg: 'bg-[#DC2626]/10',
    },
    teal: {
      icon: UserCheck,
      iconColor: 'text-[#0F766E]',
      iconBg: 'bg-[#0F766E]/10',
    },
    success: {
      icon: CheckCircle2,
      iconColor: 'text-[#16A34A]',
      iconBg: 'bg-[#16A34A]/10',
    },
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#FFF7ED] pt-8 pb-16 sm:pt-12 sm:pb-24 border-b border-neutral-200/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top Row: Clean Editorial Kicker + Bilingual Segmented Switch */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F766E]">
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.badge}</span>
          </div>

          <div
            role="group"
            aria-label="Language selector"
            className="inline-flex items-center rounded-xl bg-white p-1 border border-neutral-200/80 shadow-xs"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#0F766E] text-white'
                  : 'text-[#111827]/70 hover:text-[#111827]'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('bn')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'bn'
                  ? 'bg-[#0F766E] text-white'
                  : 'text-[#111827]/70 hover:text-[#111827]'
              }`}
            >
              বাংলা
            </button>
          </div>
        </div>

        {/* Main 2-Column Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <motion.div
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <h1
              className="font-display text-balance font-bold tracking-tight text-[#111827] leading-[1.12]"
              style={{fontSize: 'clamp(2.25rem, 4.1vw, 3.6rem)'}}
            >
              {t.headline}
            </h1>

            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#111827]/75">
              {t.subheadline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onReportClick}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#F97316] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm hover:bg-[#EA580C] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 min-h-[48px]"
              >
                <span>{t.primaryCta}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onVolunteerClick}
                className="inline-flex items-center justify-center rounded-2xl border border-[#0F766E]/30 bg-white px-6 py-3.5 text-sm sm:text-base font-semibold text-[#0F766E] hover:bg-[#0F766E]/5 hover:border-[#0F766E] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2 min-h-[48px]"
              >
                {t.secondaryCta}
              </button>
            </div>

            {/* Trust Line: Clean Unboxed Metadata */}
            <div className="mt-7 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-[#111827]/65">
              <span>{t.trustItems[0]}</span>
              <span aria-hidden="true">·</span>
              <span>{t.trustItems[1]}</span>
              <span aria-hidden="true">·</span>
              <span>{t.trustItems[2]}</span>
            </div>
          </motion.div>

          {/* Right Visual Column: Rescued Companions + Animated Map Pin + Floating Status Cards */}
          <motion.div
            initial={{opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div className="relative flex-1 rounded-[24px] bg-white p-3 shadow-[0_18px_45px_-18px_rgba(15,118,110,0.18)] border border-neutral-200/70">
              {/* Image Container */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-gradient-to-br from-[#FFF7ED] via-[#F5F5F5] to-[#0F766E]/10">
                {!imgError ? (
                  <img
                    src="/src/assets/images/hero_street_rescue_1795920809074.jpg"
                    alt="Bangladeshi rescue volunteers in teal vests gently rescuing a stray street dog wrapped in a blanket on a Dhaka neighborhood street"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
                    <ShieldCheck className="h-12 w-12 text-[#0F766E]" />
                    <p className="text-sm font-medium text-[#111827]/75">
                      PawGuard BD Community Rescue
                    </p>
                  </div>
                )}

                {/* Subtle Scrim at Bottom for Readability */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
                />

                {/* Animated Map Pin Overlay */}
                <div className="absolute top-4 left-4 flex items-center gap-2.5 rounded-2xl bg-white/95 backdrop-blur-sm px-3.5 py-2 shadow-sm border border-neutral-200/70">
                  <div className="relative flex h-6 w-6 items-center justify-center">
                    <span
                      aria-hidden="true"
                      className="animate-map-ring absolute inset-0 rounded-full bg-[#F97316]/35"
                    />
                    <span className="relative flex h-5 w-5 items-center justify-center rounded-full bg-[#F97316] text-white">
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-[#111827] whitespace-nowrap">
                    {t.pinLabel}
                  </span>
                </div>
              </div>

              {/* 3 Live Case Cards Strip (cleanly arranged below photo inside frame so zero overlap/clipping) */}
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {t.floatingCards.map((card, index) => {
                  const style = toneStyles[card.tone];
                  const Icon = style.icon;
                  const isHighlighted = activeCardIndex === index;

                  return (
                    <button
                      key={card.title}
                      type="button"
                      onClick={() => setActiveCardIndex(index)}
                      className={`flex items-start gap-2.5 rounded-2xl p-3 text-left transition-all duration-200 cursor-pointer border ${
                        isHighlighted
                          ? 'bg-[#FFF7ED] border-[#F97316]/45 shadow-xs'
                          : 'bg-[#F5F5F5]/75 border-transparent hover:bg-[#F5F5F5]'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl ${style.iconBg} ${style.iconColor}`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#111827] leading-snug">
                          {card.title}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#111827]/60 leading-snug truncate">
                          {card.detail}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
