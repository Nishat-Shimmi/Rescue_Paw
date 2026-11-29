import {useState} from 'react';
import {ArrowRight, Quote} from 'lucide-react';
import {motion} from 'motion/react';
import {Language} from '../data/content';

interface RescueStory {
  id: string;
  nameEn: string;
  nameBn: string;
  outcomeTitleEn: string;
  outcomeTitleBn: string;
  locationEn: string;
  locationBn: string;
  metricsEn: string;
  metricsBn: string;
  beforeImg: string;
  afterImg: string;
  beforeAltEn: string;
  afterAltEn: string;
  beforeCaptionEn: string;
  beforeCaptionBn: string;
  afterCaptionEn: string;
  afterCaptionBn: string;
  quoteEn: string;
  quoteBn: string;
  rescuerNameEn: string;
  rescuerNameBn: string;
  rescuerRoleEn: string;
  rescuerRoleBn: string;
}

const RESCUE_STORIES: RescueStory[] = [
  {
    id: 'babu',
    nameEn: 'Babu',
    nameBn: 'বাবু',
    outcomeTitleEn: 'Babu — Road injury treated & vaccinated',
    outcomeTitleBn: 'বাবু — সড়ক আঘাত চিকিৎসা ও টিকা সম্পন্ন',
    locationEn: 'Dhanmondi 27, Dhaka',
    locationBn: 'ধানমন্ডি ২৭, ঢাকা',
    metricsEn: '38 min dispatch · 14 days recovery',
    metricsBn: '৩৮ মিনিটে সাড়া · ১৪ দিনে সুস্থ',
    beforeImg: '/src/assets/images/story_babu_before_1795920994797.jpg',
    afterImg: '/src/assets/images/story_babu_after_1795920994026.jpg',
    beforeAltEn: 'Before rescue: thin brown stray dog sitting timidly beside a damp Dhaka curb',
    afterAltEn: 'After rescue: healthy brown Deshi dog smiling in a sunlit Dhaka courtyard wearing a teal collar',
    beforeCaptionEn: 'Found limping in alleyway',
    beforeCaptionBn: 'গলিতে আহত ও ভীত অবস্থায় পাওয়া',
    afterCaptionEn: 'Vaccinated & safe in courtyard',
    afterCaptionBn: 'টিকা সম্পন্ন ও নিরাপদ আশ্রয়ে সুস্থ',
    quoteEn:
      'A commuter pinned Babu’s exact lane on PawGuard BD. Before, we lost hours checking vague posts; that evening our team reached him in 38 minutes and got him to Dr. Rafiq’s clinic.',
    quoteBn:
      'একজন পথচারী PawGuard BD-তে বাবুর সঠিক গলি পিন করেছিলেন। আগে ভুল তথ্য খুঁজতে ঘণ্টা পার হতো; সেদিন ৩৮ মিনিটেই আমরা পৌঁছে ক্লিনিকে নিয়ে যাই।',
    rescuerNameEn: 'Tasnim Rahman',
    rescuerNameBn: 'তাসনিম রহমান',
    rescuerRoleEn: 'Lead Volunteer, Dhanmondi Stray Aid',
    rescuerRoleBn: 'লিড স্বেচ্ছাসেবক, ধানমন্ডি স্ট্রে এইড',
  },
  {
    id: 'misti',
    nameEn: 'Misti',
    nameBn: 'মিষ্টি',
    outcomeTitleEn: 'Misti — Rescued from alley & fostered',
    outcomeTitleBn: 'মিষ্টি — গলি থেকে উদ্ধার ও ফস্টার কেয়ার',
    locationEn: 'Mirpur 10, Dhaka',
    locationBn: 'মিরপুর ১০, ঢাকা',
    metricsEn: '25 min dispatch · Adopted safely',
    metricsBn: '২৫ মিনিটে সাড়া · নিরাপদ দত্তক',
    beforeImg: '/src/assets/images/story_misti_before_1795920994211.jpg',
    afterImg: '/src/assets/images/story_misti_after_1795920995052.jpg',
    beforeAltEn: 'Before rescue: scared dusty ginger kitten crouching near a bicycle wheel in Dhaka',
    afterAltEn: 'After rescue: clean healthy ginger tabby cat relaxing on a woven mat with a caregiver',
    beforeCaptionEn: 'Stranded beside bicycle lane',
    beforeCaptionBn: 'রাস্তার পাশে ভীত ও অসহায় অবস্থায়',
    afterCaptionEn: 'Healthy in loving foster home',
    afterCaptionBn: 'যত্নশীল ফস্টার হোমে সুস্থ ও নিরাপদ',
    quoteEn:
      'Because the citizen uploaded a photo with GPS coordinates, I spotted Misti hiding behind the cycle stand immediately. She went from dehydrated on the street to thriving indoors.',
    quoteBn:
      'নাগরিক ছবি ও জিপিএস লোকেশন দেওয়ায় সাইকেল স্ট্যান্ডের পাশ থেকে মিষ্টিকে দ্রুত খুঁজে পাই। দুর্বল অবস্থা থেকে এখন সে পুরোপুরি সুস্থ।',
    rescuerNameEn: 'Nadia Chowdhury',
    rescuerNameBn: 'নাদিয়া চৌধুরী',
    rescuerRoleEn: 'Foster Coordinator, Mirpur Paws Network',
    rescuerRoleBn: 'ফস্টার সমন্বয়কারী, মিরপুর পজ নেটওয়ার্ক',
  },
  {
    id: 'kalu',
    nameEn: 'Kalu',
    nameBn: 'কালু',
    outcomeTitleEn: 'Kalu — Poisoning scare prevented & healed',
    outcomeTitleBn: 'কালু — বিষক্রিয়ার ঝুঁকি রোধ ও সুস্থতা',
    locationEn: 'GEC Circle, Chattogram',
    locationBn: 'জিইসি মোড়, চট্টগ্রাম',
    metricsEn: '22 min dispatch · Community cared',
    metricsBn: '২২ মিনিটে সাড়া · এলাকাবাসীর সুরক্ষা',
    beforeImg: '/src/assets/images/story_kalu_before_1795920995470.jpg',
    afterImg: '/src/assets/images/story_kalu_after_1795920995480.jpg',
    beforeAltEn: 'Before rescue: exhausted black-and-tan street dog resting weakly beside a market shutter',
    afterAltEn: 'After rescue: energetic black-and-tan street dog standing happily beside a smiling local caregiver',
    beforeCaptionEn: 'Weak near closed market',
    beforeCaptionBn: 'বাজারের পাশে দুর্বল ও নিস্তেজ অবস্থায়',
    afterCaptionEn: 'Recovered with local caregivers',
    afterCaptionBn: 'চিকিৎসা শেষে এলাকাবাসীর সাথে প্রাণবন্ত',
    quoteEn:
      'A shopkeeper reported suspected tainted food in time. Our Chattogram alert reached local volunteers and a vet within 22 minutes—saving Kalu and warning the whole block.',
    quoteBn:
      'একজন দোকানদার সময়মতো সন্দেহজনক খাবারের রিপোর্ট করেছিলেন। ২২ মিনিটের মধ্যে আমাদের চট্টগ্রামের স্বেচ্ছাসেবক ও ভেট পৌঁছে কালুকে বাঁচিয়েছেন।',
    rescuerNameEn: 'Dr. Mahbub Alam',
    rescuerNameBn: 'ডা. মাহবুব আলম',
    rescuerRoleEn: 'Partner Veterinarian, Chattogram Pet Care',
    rescuerRoleBn: 'পার্টনার ভেটেরিনারি ডাক্তার, চট্টগ্রাম পেট কেয়ার',
  },
];

type ViewMode = 'split' | 'before' | 'after';

interface SuccessStoriesSectionProps {
  lang: Language;
  onReportClick: () => void;
}

export function SuccessStoriesSection({
  lang,
  onReportClick,
}: SuccessStoriesSectionProps) {
  const [viewModes, setViewModes] = useState<Record<string, ViewMode>>({
    babu: 'split',
    misti: 'split',
    kalu: 'split',
  });
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const setCardMode = (id: string, mode: ViewMode) => {
    setViewModes((prev) => ({...prev, [id]: mode}));
  };

  const sectionText = {
    en: {
      kicker: 'Success Stories',
      title: 'Real-world rescues powered by neighbors.',
      subtitle:
        'See how fast citizen reporting turns street emergencies into safe recoveries across Bangladesh.',
      beforeLabel: 'Before',
      afterLabel: 'After',
      splitLabel: 'Before & After',
      ctaPrompt: 'Have you spotted a stray in distress?',
      ctaBtn: 'Report an Incident',
    },
    bn: {
      kicker: 'সফল উদ্ধারের গল্প',
      title: 'প্রতিবেশীদের সচেতনতায় বাস্তব উদ্ধার ও সুস্থতা।',
      subtitle:
        'দেখুন কীভাবে নাগরিকদের দ্রুত রিপোর্ট বাংলাদেশজুড়ে পথপ্রাণীদের নিরাপদ সুস্থতায় বদলে দেয়।',
      beforeLabel: 'আগে',
      afterLabel: 'পরে',
      splitLabel: 'আগে ও পরে',
      ctaPrompt: 'আপনার এলাকায় কি কোনো বিপদগ্রস্ত পথপ্রাণী দেখেছেন?',
      ctaBtn: 'ঘটনা রিপোর্ট করুন',
    },
  }[lang];

  return (
    <section
      id="success-stories"
      className="bg-white py-16 sm:py-24 border-b border-neutral-200/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Heading */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0F766E]">
              {sectionText.kicker}
            </p>
            <h2 className="mt-2 font-display text-balance text-3xl sm:text-4xl font-bold tracking-tight text-[#111827]">
              {sectionText.title}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#111827]/70 leading-relaxed">
              {sectionText.subtitle}
            </p>
          </div>
        </div>

        {/* 3 Rescue Outcome Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {RESCUE_STORIES.map((story, idx) => {
            const mode = viewModes[story.id] || 'split';

            return (
              <motion.article
                key={story.id}
                initial={{opacity: 0, y: 12}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-40px'}}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col justify-between rounded-[22px] bg-[#F5F5F5] p-4 sm:p-5 border border-neutral-200/70"
              >
                <div>
                  {/* Interactive Before / After Photo Frame */}
                  <div className="overflow-hidden rounded-[16px] bg-white border border-neutral-200/70">
                    {mode === 'split' ? (
                      <div className="grid grid-cols-2 gap-1 bg-white p-1">
                        {/* Before Photo */}
                        <div className="relative aspect-[4/3] overflow-hidden rounded-l-[12px] bg-neutral-200">
                          {!brokenImages[`${story.id}-before`] ? (
                            <img
                              src={story.beforeImg}
                              alt={story.beforeAltEn}
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setBrokenImages((prev) => ({
                                  ...prev,
                                  [`${story.id}-before`]: true,
                                }))
                              }
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-neutral-200 p-2 text-center text-xs text-neutral-600">
                              {sectionText.beforeLabel}
                            </div>
                          )}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/75 to-transparent"
                          />
                          <span className="absolute bottom-2 left-2.5 text-[11px] font-semibold text-white">
                            {sectionText.beforeLabel}
                          </span>
                        </div>

                        {/* After Photo */}
                        <div className="relative aspect-[4/3] overflow-hidden rounded-r-[12px] bg-[#FFF7ED]">
                          {!brokenImages[`${story.id}-after`] ? (
                            <img
                              src={story.afterImg}
                              alt={story.afterAltEn}
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setBrokenImages((prev) => ({
                                  ...prev,
                                  [`${story.id}-after`]: true,
                                }))
                              }
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-[#FFF7ED] p-2 text-center text-xs text-[#0F766E]">
                              {sectionText.afterLabel}
                            </div>
                          )}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/75 to-transparent"
                          />
                          <span className="absolute bottom-2 left-2.5 text-[11px] font-semibold text-white">
                            {sectionText.afterLabel}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100">
                        <img
                          src={mode === 'before' ? story.beforeImg : story.afterImg}
                          alt={
                            mode === 'before' ? story.beforeAltEn : story.afterAltEn
                          }
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/75 to-transparent"
                        />
                        <p className="absolute bottom-2.5 left-3 right-3 text-xs font-medium text-white">
                          {mode === 'before'
                            ? lang === 'en'
                              ? `${sectionText.beforeLabel} · ${story.beforeCaptionEn}`
                              : `${sectionText.beforeLabel} · ${story.beforeCaptionBn}`
                            : lang === 'en'
                              ? `${sectionText.afterLabel} · ${story.afterCaptionEn}`
                              : `${sectionText.afterLabel} · ${story.afterCaptionBn}`}
                        </p>
                      </div>
                    )}

                    {/* Segmented Photo View Control */}
                    <div
                      role="group"
                      aria-label={`Photo comparison mode for ${story.nameEn}`}
                      className="grid grid-cols-3 gap-1 border-t border-neutral-200/70 bg-white p-1"
                    >
                      {(
                        [
                          {key: 'split' as const, label: sectionText.splitLabel},
                          {key: 'before' as const, label: sectionText.beforeLabel},
                          {key: 'after' as const, label: sectionText.afterLabel},
                        ] as const
                      ).map((tab) => (
                        <button
                          key={tab.key}
                          type="button"
                          onClick={() => setCardMode(story.id, tab.key)}
                          className={`rounded-lg py-1.5 text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                            mode === tab.key
                              ? 'bg-[#0F766E] text-white'
                              : 'text-[#111827]/70 hover:bg-[#F5F5F5] hover:text-[#111827]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Clean Unboxed Metadata */}
                  <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#111827]/65 tabular-nums">
                    <span className="text-[#0F766E] font-semibold">
                      {lang === 'en' ? story.locationEn : story.locationBn}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {lang === 'en' ? story.metricsEn : story.metricsBn}
                    </span>
                  </div>

                  {/* Outcome Heading */}
                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#111827] leading-snug">
                    {lang === 'en' ? story.outcomeTitleEn : story.outcomeTitleBn}
                  </h3>
                </div>

                {/* Attributable Local Rescuer Testimonial */}
                <div className="mt-4 rounded-2xl bg-white p-4 border border-neutral-200/70">
                  <div className="flex items-start gap-2.5">
                    <Quote
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]"
                      aria-hidden="true"
                    />
                    <blockquote className="text-xs sm:text-[13px] text-[#111827]/80 leading-relaxed">
                      “{lang === 'en' ? story.quoteEn : story.quoteBn}”
                    </blockquote>
                  </div>

                  <div className="mt-3 pt-3 border-t border-neutral-100">
                    <p className="text-xs font-bold text-[#111827]">
                      {lang === 'en' ? story.rescuerNameEn : story.rescuerNameBn}
                    </p>
                    <p className="text-[11px] text-[#111827]/65">
                      {lang === 'en' ? story.rescuerRoleEn : story.rescuerRoleBn}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Action Bar */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-[20px] bg-[#FFF7ED] px-6 py-4 border border-[#F97316]/25">
          <p className="text-sm font-medium text-[#111827]">
            {sectionText.ctaPrompt}
          </p>
          <button
            type="button"
            onClick={onReportClick}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#F97316] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#EA580C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{sectionText.ctaBtn}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
