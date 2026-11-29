export type Language = 'en' | 'bn';

export type IncidentCategory =
  | 'cruelty'
  | 'injured'
  | 'poisoning'
  | 'bite'
  | 'abandonment';

export interface DispatchCase {
  id: string;
  category: IncidentCategory;
  titleEn: string;
  titleBn: string;
  areaEn: string;
  areaBn: string;
  timeEn: string;
  timeBn: string;
  status: 'reported' | 'assigned' | 'resolved';
  responderEn: string;
  responderBn: string;
  lat: number;
  lng: number;
}

export const INITIAL_DISPATCH_CASES: DispatchCase[] = [
  {
    id: 'PG-2409',
    category: 'injured',
    titleEn: 'Injured stray dog near traffic circle',
    titleBn: 'ট্রাফিক মোড়ের কাছে আহত পথকুকুর',
    areaEn: 'Dhanmondi 27, Dhaka',
    areaBn: 'ধানমন্ডি ২৭, ঢাকা',
    timeEn: '4 min ago',
    timeBn: '৪ মিনিট আগে',
    status: 'reported',
    responderEn: 'Nearest rescue unit notified',
    responderBn: 'নিকটস্থ রেসকিউ টিমকে জানানো হয়েছে',
    lat: 23.7512,
    lng: 90.3765,
  },
  {
    id: 'PG-2408',
    category: 'poisoning',
    titleEn: 'Suspected toxic food alert in lane',
    titleBn: 'গলিতে সন্দেহজনক বিষাক্ত খাবারের ঝুঁকি',
    areaEn: 'Mirpur 10, Block C',
    areaBn: 'মিরপুর ১০, ব্লক সি',
    timeEn: '18 min ago',
    timeBn: '১৮ মিনিট আগে',
    status: 'assigned',
    responderEn: 'Assigned · Volunteer Tasnim',
    responderBn: 'দায়িত্বে · স্বেচ্ছাসেবক তাসনিম',
    lat: 23.8069,
    lng: 90.3687,
  },
  {
    id: 'PG-2406',
    category: 'cruelty',
    titleEn: 'Abandoned puppy box reported near park',
    titleBn: 'পার্কের পাশে পরিত্যক্ত কুকুরছানা রিপোর্ট',
    areaEn: 'Uttara Sector 7, Dhaka',
    areaBn: 'উত্তরা সেক্টর ৭, ঢাকা',
    timeEn: '34 min ago',
    timeBn: '৩৪ মিনিট আগে',
    status: 'reported',
    responderEn: 'Alerting Uttara foster team',
    responderBn: 'উত্তরা ফস্টার টিমকে জানানো হচ্ছে',
    lat: 23.8692,
    lng: 90.3982,
  },
  {
    id: 'PG-2405',
    category: 'bite',
    titleEn: 'Bite risk dog isolated & vet checked',
    titleBn: 'কামড়ের ঝুঁকিপূর্ণ কুকুর পরীক্ষা সম্পন্ন',
    areaEn: 'Old Dhaka (Lalbagh)',
    areaBn: 'পুরান ঢাকা (লালবাগ)',
    timeEn: '48 min ago',
    timeBn: '৪৮ মিনিট আগে',
    status: 'assigned',
    responderEn: 'Vet Team En Route · Dr. Hasan',
    responderBn: 'ভেট টিম পথে · ডা. হাসান',
    lat: 23.7195,
    lng: 90.3881,
  },
  {
    id: 'PG-2404',
    category: 'injured',
    titleEn: 'Kitten treated & vaccinated safely',
    titleBn: 'বিড়ালছানাকে চিকিৎসা ও টিকা দেওয়া হয়েছে',
    areaEn: 'Banani Road 11, Dhaka',
    areaBn: 'বনানী রোড ১১, ঢাকা',
    timeEn: '1 hr ago',
    timeBn: '১ ঘণ্টা আগে',
    status: 'resolved',
    responderEn: 'Dr. Rafiq Vet Clinic',
    responderBn: 'ডা. রফিক ভেট ক্লিনিক',
    lat: 23.7937,
    lng: 90.4066,
  },
];

export const BD_NEIGHBORHOODS = [
  {en: 'Dhanmondi, Dhaka', bn: 'ধানমন্ডি, ঢাকা', lat: 23.7461, lng: 90.3742},
  {en: 'Gulshan & Banani, Dhaka', bn: 'গুলশান ও বনানী, ঢাকা', lat: 23.7925, lng: 90.4078},
  {en: 'Mirpur, Dhaka', bn: 'মিরপুর, ঢাকা', lat: 23.8042, lng: 90.3667},
  {en: 'Uttara, Dhaka', bn: 'উত্তরা, ঢাকা', lat: 23.8759, lng: 90.3795},
  {en: 'Mohammadpur, Dhaka', bn: 'মোহাম্মদপুর, ঢাকা', lat: 23.7662, lng: 90.3589},
  {en: 'Old Dhaka (Puran Dhaka)', bn: 'পুরান ঢাকা', lat: 23.7104, lng: 90.4074},
  {en: 'GEC Circle, Chattogram', bn: 'জিইসি মোড়, চট্টগ্রাম', lat: 22.3591, lng: 91.8215},
  {en: 'Zindabazar, Sylhet', bn: 'জিন্দাবাজার, সিলেট', lat: 24.8949, lng: 91.8687},
];

export const COPY = {
  en: {
    nav: {
      howItWorks: 'How It Works',
      features: 'Features',
      citizens: 'Citizens & Volunteers',
      stories: 'Success Stories',
      partner: 'Partner',
      reportCta: 'Report an Incident',
    },
    hero: {
      badge: 'Bangladesh’s Community Animal Safety Platform',
      headline: 'Report cruelty. Protect strays. Build safer communities.',
      subheadline:
        'Report animal cruelty, injured strays, poisoning, and bite risks—then get connected with local rescue, veterinary, and community support.',
      primaryCta: 'Report an Incident',
      secondaryCta: 'Become a Volunteer',
      trustItems: ['Free reporting', 'Community-powered', 'Privacy protected'],
      pinLabel: 'Dhanmondi 27 · Dhaka',
      floatingCards: [
        {
          title: 'Injured stray reported',
          detail: 'Dhanmondi Rd 27 · 2m ago',
          tone: 'alert' as const,
        },
        {
          title: 'Volunteer assigned',
          detail: 'Dr. Rafiq · Rescue Unit',
          tone: 'teal' as const,
        },
        {
          title: 'Case resolved',
          detail: 'Treated, vaccinated & safe',
          tone: 'success' as const,
        },
      ],
    },
    howItWorks: {
      kicker: 'Simple Civic Workflow',
      title: 'One platform. One community. Faster response.',
      subtitle:
        'Designed so any citizen can alert nearby help in under 45 seconds—even on a slow mobile connection.',
      steps: [
        {
          num: '01',
          title: 'See an issue',
          desc: 'Notice an injured stray, cruelty, poisoning risk, or dog/cat bite concern on your street.',
        },
        {
          num: '02',
          title: 'Report with photo and location',
          desc: 'Upload a clear photo or video, pin the neighborhood spot, and keep your identity private.',
        },
        {
          num: '03',
          title: 'Get connected with volunteers, vets, or NGOs',
          desc: 'Verified local rescuers, partner veterinary clinics, and welfare groups receive an instant alert.',
        },
        {
          num: '04',
          title: 'Track the case until resolved',
          desc: 'Follow live updates from volunteer dispatch and medical treatment to safe recovery.',
        },
      ],
    },
    features: {
      kicker: 'Core Platform Capabilities',
      title: 'Everything you need to protect stray animals.',
      subtitle:
        'Built for rapid citizen action, reliable neighborhood coordination, and humane community safety across Bangladesh.',
      items: [
        {
          id: 'cruelty' as const,
          title: 'Cruelty reporting',
          desc: 'Document abuse or neglect safely with confidential identity protection.',
          actionLabel: 'Report cruelty',
        },
        {
          id: 'injured' as const,
          title: 'Injured animal report',
          desc: 'Flag road accidents or sick strays for rapid emergency rescue dispatch.',
          actionLabel: 'Report injury',
        },
        {
          id: 'poisoning' as const,
          title: 'Poisoning report',
          desc: 'Alert neighborhoods immediately to toxic baiting or poisoning threats.',
          actionLabel: 'Alert poisoning',
        },
        {
          id: 'bite' as const,
          title: 'Dog/cat bite guidance',
          desc: 'Instant WHO-aligned first-aid steps and nearby rabies PEP clinic guidance.',
          actionLabel: 'View first-aid guide',
        },
        {
          id: 'evidence' as const,
          title: 'Photo, video & GPS evidence',
          desc: 'Timestamped media and pinned street coordinates help teams locate strays fast.',
          actionLabel: 'Attach & pin demo',
        },
        {
          id: 'network' as const,
          title: 'Volunteer & vet network',
          desc: 'Direct routing to verified Dhaka, Chattogram, and nationwide vets and NGOs.',
          actionLabel: 'Join network',
        },
      ],
    },
    citizensVolunteers: {
      kicker: 'Two Sides, One Shared Mission',
      title: 'See something? Report it safely.',
      citizensHeading: 'For Citizens',
      citizensLead: 'Every neighbor can trigger help without risking personal safety.',
      citizenBenefits: [
        'Report cruelty, injury, poisoning, or bites',
        'Upload photo/video and location',
        'Get connected with local help',
        'Track report status',
        'Stay private and protected',
      ],
      volunteersHeading: 'For Volunteers & Vets',
      volunteersLead: 'Spend less time searching WhatsApp groups and more time saving lives.',
      volunteerBenefits: [
        'Receive verified local reports',
        'Accept cases near you',
        'Coordinate with vets and NGOs',
        'Update case status',
      ],
      volunteerCta: 'Become a Volunteer',
      reportCta: 'Report an Incident',
      vetPhotoCaption: 'Verified vet & community responder coordination in Dhaka',
      mockup: {
        citizenTab: 'Citizen View',
        volunteerTab: 'Volunteer Dispatch',
        citizenQuickTitle: 'Quick Incident Check',
        citizenQuickSubtitle: 'Tap an option to start a 45-second protected report',
        citizenLiveLabel: 'Your Live Tracked Case',
        volunteerQueueTitle: 'Nearby Verified Alerts',
        acceptBtn: 'Accept Case',
        advanceBtn: 'Mark Resolved',
        acceptedBadge: 'Assigned to You',
        resolvedBadge: 'Resolved',
      },
    },
    finalCta: {
      headline: 'Be the reason an animal gets help today.',
      subheadline: 'Report an incident, volunteer, partner with us, or support a rescue.',
      btnReport: 'Report an Incident',
      btnVolunteer: 'Become a Volunteer',
      btnPartner: 'Partner With Us',
    },
    footer: {
      tagline:
        'Community-powered animal welfare and civic safety platform serving neighborhoods across Bangladesh.',
      linksTitle: 'Platform',
      connectTitle: 'Community & Safety',
      links: {
        about: 'About PawGuard BD',
        report: 'Report an Incident',
        volunteer: 'Become a Volunteer',
        partner: 'Partner With Us',
        privacy: 'Privacy Policy',
        contact: 'Contact',
      },
      copyright: '© 2026 PawGuard BD. Built for safer, kinder communities in Bangladesh.',
    },
  },
  bn: {
    nav: {
      howItWorks: 'যেভাবে কাজ করে',
      features: 'সুবিধাসমূহ',
      citizens: 'নাগরিক ও স্বেচ্ছাসেবক',
      stories: 'সফল উদ্ধার',
      partner: 'পার্টনার',
      reportCta: 'ঘটনা রিপোর্ট করুন',
    },
    hero: {
      badge: 'বাংলাদেশের কমিউনিটি প্রাণী সুরক্ষা প্ল্যাটফর্ম',
      headline: 'নির্যাতন রুখুন। পথপ্রাণী বাঁচান। নিরাপদ সমাজ গড়ুন।',
      subheadline:
        'প্রাণী নির্যাতন, আহত পথপ্রাণী, বিষপ্রয়োগ এবং কামড়ের ঝুঁকি দ্রুত রিপোর্ট করুন—সাথে সাথে যুক্ত হন স্থানীয় রেসকিউ, ভেট ও কমিউনিটি সহায়তার সাথে।',
      primaryCta: 'ঘটনা রিপোর্ট করুন',
      secondaryCta: 'স্বেচ্ছাসেবক হোন',
      trustItems: ['বিনামূল্যে রিপোর্টিং', 'কমিউনিটি-চালিত', 'গোপনীয়তা সুরক্ষিত'],
      pinLabel: 'ধানমন্ডি ২৭ · ঢাকা',
      floatingCards: [
        {
          title: 'আহত পথপ্রাণী রিপোর্ট হয়েছে',
          detail: 'ধানমন্ডি রোড ২৭ · ২ মিনিট আগে',
          tone: 'alert' as const,
        },
        {
          title: 'স্বেচ্ছাসেবক যুক্ত হয়েছেন',
          detail: 'ডা. রফিক · রেসকিউ ইউনিট',
          tone: 'teal' as const,
        },
        {
          title: 'কেস সমাধান হয়েছে',
          detail: 'চিকিৎসা ও টিকা সম্পন্ন',
          tone: 'success' as const,
        },
      ],
    },
    howItWorks: {
      kicker: 'সহজ নাগরিক প্রক্রিয়া',
      title: 'এক প্ল্যাটফর্ম। এক কমিউনিটি। দ্রুত সাড়া।',
      subtitle:
        'যেকোনো নাগরিক যেন ৪৫ সেকেন্ডেরও কম সময়ে—সাধারণ মোবাইল নেটওয়ার্কেও—পাশের সাহায্যকারী দলকে জানাতে পারেন।',
      steps: [
        {
          num: '০১',
          title: 'সমস্যা দেখুন',
          desc: 'আপনার এলাকায় আহত পথপ্রাণী, নির্যাতন, বিষপ্রয়োগ বা কামড়ের ঝুঁকি নজরে এলে প্রস্তুত থাকুন।',
        },
        {
          num: '০২',
          title: 'ছবি ও লোকেশনসহ রিপোর্ট করুন',
          desc: 'স্পষ্ট ছবি বা ভিডিও দিন, ম্যাপে রাস্তা চিহ্নিত করুন এবং নিজের পরিচয় গোপন রাখুন।',
        },
        {
          num: '০৩',
          title: 'স্বেচ্ছাসেবক, ভেট বা এনজিওর সাথে যুক্ত হোন',
          desc: 'নিকটস্থ যাচাইকৃত উদ্ধারকর্মী, ভেটেরিনারি ক্লিনিক ও কল্যাণ সংস্থা তাৎক্ষণিক বার্তা পাবে।',
        },
        {
          num: '০৪',
          title: 'সমাধান না হওয়া পর্যন্ত ট্র্যাক করুন',
          desc: 'স্বেচ্ছাসেবক পৌঁছানো থেকে চিকিৎসা ও সুস্থ হয়ে ওঠা পর্যন্ত লাইভ আপডেট দেখুন।',
        },
      ],
    },
    features: {
      kicker: 'মূল সুবিধাসমূহ',
      title: 'পথপ্রাণীদের সুরক্ষায় প্রয়োজনীয় সবকিছু।',
      subtitle:
        'সারা বাংলাদেশে দ্রুত নাগরিক রিপোর্টিং, সমন্বিত উদ্ধার ও মানবিক নিরাপত্তার জন্য নির্মিত।',
      items: [
        {
          id: 'cruelty' as const,
          title: 'নির্যাতন রিপোর্টিং',
          desc: 'আপনার পরিচয় গোপন রেখে নিরাপদে প্রাণী নির্যাতন বা অবহেলার প্রমাণ জমা দিন।',
          actionLabel: 'নির্যাতন রিপোর্ট করুন',
        },
        {
          id: 'injured' as const,
          title: 'আহত প্রাণী রিপোর্ট',
          desc: 'সড়ক দুর্ঘটনা বা অসুস্থ পথপ্রাণীর জরুরি উদ্ধারের জন্য দ্রুত বার্তা পাঠান।',
          actionLabel: 'আহত প্রাণী জানান',
        },
        {
          id: 'poisoning' as const,
          title: 'বিষপ্রয়োগ রিপোর্ট',
          desc: 'বিষ মেশানো খাবার বা গণ-বিষপ্রয়োগের ঝুঁকি দেখলেই পুরো মহল্লাকে সতর্ক করুন।',
          actionLabel: 'সতর্কতা দিন',
        },
        {
          id: 'bite' as const,
          title: 'কুকুর/বিড়াল কামড় নির্দেশিকা',
          desc: 'WHO-সম্মত প্রাথমিক চিকিৎসা এবং নিকটস্থ জলাতঙ্ক (PEP) টিকা কেন্দ্রের নির্দেশনা।',
          actionLabel: 'প্রাথমিক চিকিৎসা দেখুন',
        },
        {
          id: 'evidence' as const,
          title: 'ছবি, ভিডিও ও জিপিএস প্রমাণ',
          desc: 'সময়যুক্ত ছবি এবং পিন করা লোকেশন উদ্ধারকারীদের দ্রুত প্রাণীটি খুঁজে পেতে সাহায্য করে।',
          actionLabel: 'লোকেশন পিন দেখুন',
        },
        {
          id: 'network' as const,
          title: 'স্বেচ্ছাসেবক ও ভেট নেটওয়ার্ক',
          desc: 'ঢাকা, চট্টগ্রাম ও দেশজুড়ে যাচাইকৃত ভেট ক্লিনিক ও এনজিওদের সাথে সরাসরি সংযোগ।',
          actionLabel: 'নেটওয়ার্কে যুক্ত হোন',
        },
      ],
    },
    citizensVolunteers: {
      kicker: 'দুই দিকের সমন্বয়ে সুরক্ষা',
      title: 'কিছু দেখলে? নিরাপদে রিপোর্ট করুন।',
      citizensHeading: 'নাগরিকদের জন্য',
      citizensLead: 'ব্যক্তিগত ঝুঁকি ছাড়াই প্রতিবেশীরা দ্রুত সাহায্য পাঠাতে পারেন।',
      citizenBenefits: [
        'নির্যাতন, আঘাত, বিষপ্রয়োগ বা কামড়ের ঘটনা রিপোর্ট করুন',
        'ছবি/ভিডিও এবং সঠিক লোকেশন আপলোড করুন',
        'স্থানীয় সাহায্যকারীদের সাথে দ্রুত যুক্ত হোন',
        'রিপোর্টের বর্তমান অবস্থা ট্র্যাক করুন',
        'পরিচয় গোপন ও সুরক্ষিত রাখুন',
      ],
      volunteersHeading: 'স্বেচ্ছাসেবক ও ভেটদের জন্য',
      volunteersLead: 'বিচ্ছিন্ন গ্রুপে খোঁজাখুঁজি কমিয়ে দ্রুত প্রাণী বাঁচান।',
      volunteerBenefits: [
        'আপনার এলাকার যাচাইকৃত রিপোর্ট পান',
        'কাছাকাছি কেস গ্রহণ করুন',
        'ভেট এবং এনজিওদের সাথে সমন্বয় করুন',
        'কেসের সর্বশেষ অবস্থা আপডেট করুন',
      ],
      volunteerCta: 'স্বেচ্ছাসেবক হোন',
      reportCta: 'ঘটনা রিপোর্ট করুন',
      vetPhotoCaption: 'ঢাকায় যাচাইকৃত ভেট ও কমিউনিটি স্বেচ্ছাসেবকদের সমন্বিত সেবা',
      mockup: {
        citizenTab: 'নাগরিক ভিউ',
        volunteerTab: 'স্বেচ্ছাসেবক ডিসপ্যাচ',
        citizenQuickTitle: 'দ্রুত রিপোর্ট শুরু করুন',
        citizenQuickSubtitle: 'নিরাপদ রিপোর্ট শুরু করতে একটি ধরন বাছুন',
        citizenLiveLabel: 'আপনার লাইভ কেস ট্র্যাকার',
        volunteerQueueTitle: 'কাছাকাছি যাচাইকৃত অ্যালার্ট',
        acceptBtn: 'কেস গ্রহণ করুন',
        advanceBtn: 'সমাধান হয়েছে',
        acceptedBadge: 'আপনার দায়িত্বে',
        resolvedBadge: 'সমাধান হয়েছে',
      },
    },
    finalCta: {
      headline: 'আজ একটি প্রাণীর সাহায্য পাওয়ার কারণ হোন।',
      subheadline: 'ঘটনা রিপোর্ট করুন, স্বেচ্ছাসেবক হোন, পার্টনার হোন অথবা একটি উদ্ধারকাজে সহায়তা করুন।',
      btnReport: 'ঘটনা রিপোর্ট করুন',
      btnVolunteer: 'স্বেচ্ছাসেবক হোন',
      btnPartner: 'আমাদের সাথে যুক্ত হোন',
    },
    footer: {
      tagline:
        'বাংলাদেশের প্রতিটি এলাকায় কমিউনিটি-ভিত্তিক প্রাণী কল্যাণ ও নাগরিক নিরাপত্তা প্ল্যাটফর্ম।',
      linksTitle: 'প্ল্যাটফর্ম',
      connectTitle: 'কমিউনিটি ও সুরক্ষা',
      links: {
        about: 'PawGuard BD সম্পর্কে',
        report: 'ঘটনা রিপোর্ট করুন',
        volunteer: 'স্বেচ্ছাসেবক হোন',
        partner: 'আমাদের সাথে যুক্ত হোন',
        privacy: 'গোপনীয়তা নীতি',
        contact: 'যোগাযোগ',
      },
      copyright: '© ২০২৬ PawGuard BD। বাংলাদেশে নিরাপদ ও সহানুভূতিশীল সমাজ গড়ার লক্ষ্যে নির্মিত।',
    },
  },
} as const;
