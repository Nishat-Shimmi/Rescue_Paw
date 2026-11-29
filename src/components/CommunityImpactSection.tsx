import {useState} from 'react';
import {Clock, HeartHandshake, ShieldCheck} from 'lucide-react';
import {motion} from 'motion/react';
import {
  Area,
  AreaChart,
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {Language} from '../data/content';

type RegionFilter = 'all' | 'dhaka' | 'regional';

interface ImpactDataPoint {
  monthEn: string;
  monthBn: string;
  rescues: number;
  volunteerHours: number;
  responseMinutes: number;
}

const IMPACT_DATA: Record<
  RegionFilter,
  {
    kpis: {
      rescuesThisMonth: string;
      rescuesContextEn: string;
      rescuesContextBn: string;
      avgResponse: string;
      responseContextEn: string;
      responseContextBn: string;
      volunteerHours: string;
      hoursContextEn: string;
      hoursContextBn: string;
    };
    series: ImpactDataPoint[];
  }
> = {
  all: {
    kpis: {
      rescuesThisMonth: '342',
      rescuesContextEn: '+24% vs. October · Across 8 city zones',
      rescuesContextBn: 'গত মাসের চেয়ে +২৪% বেশি · ৮টি শহরে',
      avgResponse: '28 min',
      responseContextEn: 'Down from 47 min in June · Verified dispatch',
      responseContextBn: 'জুন মাসের ৪৭ মিনিট থেকে কমে ২৮ মিনিট',
      volunteerHours: '1,840 hrs',
      hoursContextEn: '148 active volunteers & 26 partner clinics',
      hoursContextBn: '১৪৮ জন সক্রিয় স্বেচ্ছাসেবক ও ২৬টি ক্লিনিক',
    },
    series: [
      {monthEn: 'Jun', monthBn: 'জুন', rescues: 148, volunteerHours: 890, responseMinutes: 47},
      {monthEn: 'Jul', monthBn: 'জুলাই', rescues: 184, volunteerHours: 1060, responseMinutes: 42},
      {monthEn: 'Aug', monthBn: 'আগস্ট', rescues: 215, volunteerHours: 1210, responseMinutes: 38},
      {monthEn: 'Sep', monthBn: 'সেপ্টে', rescues: 249, volunteerHours: 1390, responseMinutes: 34},
      {monthEn: 'Oct', monthBn: 'অক্টো', rescues: 276, volunteerHours: 1560, responseMinutes: 31},
      {monthEn: 'Nov', monthBn: 'নভে', rescues: 342, volunteerHours: 1840, responseMinutes: 28},
    ],
  },
  dhaka: {
    kpis: {
      rescuesThisMonth: '238',
      rescuesContextEn: '+21% vs. October · Dhanmondi, Mirpur, Uttara',
      rescuesContextBn: 'গত মাসের চেয়ে +২১% · ধানমন্ডি, মিরপুর, উত্তরা',
      avgResponse: '24 min',
      responseContextEn: 'Down from 41 min in June · 18 partner clinics',
      responseContextBn: 'জুনের ৪১ মিনিট থেকে কমে ২৪ মিনিট',
      volunteerHours: '1,260 hrs',
      hoursContextEn: '96 active Dhaka street responders',
      hoursContextBn: 'ঢাকায় ৯৬ জন সক্রিয় উদ্ধারকর্মী',
    },
    series: [
      {monthEn: 'Jun', monthBn: 'জুন', rescues: 104, volunteerHours: 610, responseMinutes: 41},
      {monthEn: 'Jul', monthBn: 'জুলাই', rescues: 129, volunteerHours: 730, responseMinutes: 37},
      {monthEn: 'Aug', monthBn: 'আগস্ট', rescues: 152, volunteerHours: 840, responseMinutes: 33},
      {monthEn: 'Sep', monthBn: 'সেপ্টে', rescues: 174, volunteerHours: 960, responseMinutes: 29},
      {monthEn: 'Oct', monthBn: 'অক্টো', rescues: 196, volunteerHours: 1080, responseMinutes: 26},
      {monthEn: 'Nov', monthBn: 'নভে', rescues: 238, volunteerHours: 1260, responseMinutes: 24},
    ],
  },
  regional: {
    kpis: {
      rescuesThisMonth: '104',
      rescuesContextEn: '+30% vs. October · Chattogram & Sylhet',
      rescuesContextBn: 'গত মাসের চেয়ে +৩০% · চট্টগ্রাম ও সিলেট',
      avgResponse: '33 min',
      responseContextEn: 'Down from 56 min in June · 8 partner clinics',
      responseContextBn: 'জুনের ৫৬ মিনিট থেকে কমে ৩৩ মিনিট',
      volunteerHours: '580 hrs',
      hoursContextEn: '52 regional responders & vet teams',
      hoursContextBn: '৫২ জন আঞ্চলিক স্বেচ্ছাসেবক ও ভেট টিম',
    },
    series: [
      {monthEn: 'Jun', monthBn: 'জুন', rescues: 44, volunteerHours: 280, responseMinutes: 56},
      {monthEn: 'Jul', monthBn: 'জুলাই', rescues: 55, volunteerHours: 330, responseMinutes: 50},
      {monthEn: 'Aug', monthBn: 'আগস্ট', rescues: 63, volunteerHours: 370, responseMinutes: 45},
      {monthEn: 'Sep', monthBn: 'সেপ্টে', rescues: 75, volunteerHours: 430, responseMinutes: 41},
      {monthEn: 'Oct', monthBn: 'অক্টো', rescues: 80, volunteerHours: 480, responseMinutes: 37},
      {monthEn: 'Nov', monthBn: 'নভে', rescues: 104, volunteerHours: 580, responseMinutes: 33},
    ],
  },
};

interface CommunityImpactSectionProps {
  lang: Language;
}

export function CommunityImpactSection({lang}: CommunityImpactSectionProps) {
  const [region, setRegion] = useState<RegionFilter>('all');

  const current = IMPACT_DATA[region];
  const chartData = current.series.map((d) => ({
    month: lang === 'en' ? d.monthEn : d.monthBn,
    rescues: d.rescues,
    volunteerHours: d.volunteerHours,
    responseMinutes: d.responseMinutes,
  }));

  const text = {
    en: {
      kicker: 'Verified Community Impact',
      title: 'Measurable rescue impact you can trust.',
      subtitle:
        'Transparent monthly metrics from June to November 2026 showing faster dispatch and growing volunteer action across Bangladesh.',
      filters: [
        {id: 'all' as const, label: 'All Bangladesh'},
        {id: 'dhaka' as const, label: 'Dhaka Metro'},
        {id: 'regional' as const, label: 'Chattogram & Sylhet'},
      ],
      kpiLabels: {
        rescues: 'Total Rescues This Month',
        response: 'Average Response Time',
        hours: 'Total Volunteer Hours',
      },
      charts: {
        rescuesTitle: 'Monthly Rescues & Volunteer Hours',
        rescuesSub: 'Verified completed rescues vs. active community hours (Jun–Nov 2026)',
        rescuesLegend: 'Rescues',
        hoursLegend: 'Volunteer hrs',
        responseTitle: 'Response Time Improvement',
        responseSub: 'Average minutes from citizen report to volunteer dispatch',
        responseLegend: 'Avg minutes',
      },
    },
    bn: {
      kicker: 'যাচাইকৃত কমিউনিটি প্রভাব',
      title: 'বিশ্বাসযোগ্য ও পরিমাপযোগ্য উদ্ধার কার্যক্রম।',
      subtitle:
        'জুন থেকে নভেম্বর ২০২৬ পর্যন্ত মাসিক তথ্য—দ্রুত সাড়া ও স্বেচ্ছাসেবকদের ক্রমবর্ধমান অংশগ্রহণ।',
      filters: [
        {id: 'all' as const, label: 'সারা বাংলাদেশ'},
        {id: 'dhaka' as const, label: 'ঢাকা মেট্রো'},
        {id: 'regional' as const, label: 'চট্টগ্রাম ও সিলেট'},
      ],
      kpiLabels: {
        rescues: 'এই মাসে মোট উদ্ধার',
        response: 'গড় সাড়াদানের সময়',
        hours: 'মোট স্বেচ্ছাসেবা ঘণ্টা',
      },
      charts: {
        rescuesTitle: 'মাসিক উদ্ধার ও স্বেচ্ছাসেবা ঘণ্টা',
        rescuesSub: 'সফল উদ্ধার এবং স্বেচ্ছাসেবকদের মোট সময় (জুন–নভে ২০২৬)',
        rescuesLegend: 'উদ্ধার',
        hoursLegend: 'স্বেচ্ছাসেবা ঘণ্টা',
        responseTitle: 'দ্রুত সাড়াদানের অগ্রগতি',
        responseSub: 'রিপোর্ট থেকে স্বেচ্ছাসেবক পৌঁছানোর গড় সময় (মিনিট)',
        responseLegend: 'গড় মিনিট',
      },
    },
  }[lang];

  return (
    <section
      id="community-impact"
      className="bg-[#FFF7ED] py-16 sm:py-24 border-b border-neutral-200/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header + Interactive Region Filter */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0F766E]">{text.kicker}</p>
            <h2 className="mt-2 font-display text-balance text-3xl sm:text-4xl font-bold tracking-tight text-[#111827]">
              {text.title}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#111827]/70 leading-relaxed">
              {text.subtitle}
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter impact metrics by region"
            className="inline-flex flex-wrap items-center gap-1 rounded-2xl bg-white p-1.5 border border-neutral-200/80 shadow-xs self-start"
          >
            {text.filters.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setRegion(f.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  region === f.id
                    ? 'bg-[#0F766E] text-white'
                    : 'text-[#111827]/70 hover:text-[#111827] hover:bg-[#F5F5F5]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3 Key Metric Summary Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          <motion.div
            initial={{opacity: 0, y: 10}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-40px'}}
            transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
            className="rounded-[20px] bg-white p-6 border border-neutral-200/70 shadow-xs"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-semibold text-[#111827]/70">
                {text.kpiLabels.rescues}
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F766E]/10 text-[#0F766E]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <p className="mt-3 font-display tabular-nums text-3xl sm:text-4xl font-bold text-[#111827]">
              {current.kpis.rescuesThisMonth}
            </p>
            <p className="mt-1.5 text-xs font-medium text-[#16A34A]">
              {lang === 'en'
                ? current.kpis.rescuesContextEn
                : current.kpis.rescuesContextBn}
            </p>
          </motion.div>

          <motion.div
            initial={{opacity: 0, y: 10}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-40px'}}
            transition={{duration: 0.35, delay: 0.05, ease: [0.16, 1, 0.3, 1]}}
            className="rounded-[20px] bg-white p-6 border border-neutral-200/70 shadow-xs"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-semibold text-[#111827]/70">
                {text.kpiLabels.response}
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F97316]/12 text-[#F97316]">
                <Clock className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <p className="mt-3 font-display tabular-nums text-3xl sm:text-4xl font-bold text-[#111827]">
              {current.kpis.avgResponse}
            </p>
            <p className="mt-1.5 text-xs font-medium text-[#0F766E]">
              {lang === 'en'
                ? current.kpis.responseContextEn
                : current.kpis.responseContextBn}
            </p>
          </motion.div>

          <motion.div
            initial={{opacity: 0, y: 10}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-40px'}}
            transition={{duration: 0.35, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
            className="rounded-[20px] bg-white p-6 border border-neutral-200/70 shadow-xs"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-semibold text-[#111827]/70">
                {text.kpiLabels.hours}
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#16A34A]/12 text-[#16A34A]">
                <HeartHandshake className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <p className="mt-3 font-display tabular-nums text-3xl sm:text-4xl font-bold text-[#111827]">
              {current.kpis.volunteerHours}
            </p>
            <p className="mt-1.5 text-xs font-medium text-[#111827]/65">
              {lang === 'en'
                ? current.kpis.hoursContextEn
                : current.kpis.hoursContextBn}
            </p>
          </motion.div>
        </div>

        {/* Two Recharts Visualizations */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Chart 1: Monthly Rescues (Bars) + Volunteer Hours (Line) */}
          <div className="rounded-[22px] bg-white p-6 border border-neutral-200/70 shadow-xs lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
              <div>
                <h3 className="font-display text-lg font-bold text-[#111827]">
                  {text.charts.rescuesTitle}
                </h3>
                <p className="mt-0.5 text-xs text-[#111827]/65">
                  {text.charts.rescuesSub}
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs font-medium text-[#111827]/75">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#0F766E]" />
                  {text.charts.rescuesLegend}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F97316]" />
                  {text.charts.hoursLegend}
                </span>
              </div>
            </div>

            <div className="h-[260px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  data={chartData}
                  margin={{top: 8, right: 8, left: -16, bottom: 0}}
                >
                  <CartesianGrid
                    stroke="#E5E7EB"
                    strokeDasharray="3 3"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    tick={{fill: '#4B5563', fontSize: 12}}
                  />
                  <YAxis
                    yAxisId="left"
                    axisLine={false}
                    tickLine={false}
                    tick={{fill: '#4B5563', fontSize: 12}}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    axisLine={false}
                    tickLine={false}
                    tick={{fill: '#9CA3AF', fontSize: 11}}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderColor: '#E5E7EB',
                      borderRadius: '14px',
                      fontSize: '12px',
                      boxShadow: '0 8px 24px rgba(17, 24, 39, 0.08)',
                    }}
                  />
                  <Bar
                    yAxisId="left"
                    dataKey="rescues"
                    name={text.charts.rescuesLegend}
                    fill="#0F766E"
                    radius={[8, 8, 0, 0]}
                    barSize={28}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="volunteerHours"
                    name={text.charts.hoursLegend}
                    stroke="#F97316"
                    strokeWidth={2.5}
                    dot={{r: 4, fill: '#F97316', strokeWidth: 2, stroke: '#FFFFFF'}}
                    activeDot={{r: 6}}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: Average Response Time Area Chart */}
          <div className="rounded-[22px] bg-white p-6 border border-neutral-200/70 shadow-xs lg:col-span-5">
            <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
              <div>
                <h3 className="font-display text-lg font-bold text-[#111827]">
                  {text.charts.responseTitle}
                </h3>
                <p className="mt-0.5 text-xs text-[#111827]/65">
                  {text.charts.responseSub}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#111827]/75">
                <span className="h-2.5 w-2.5 rounded-full bg-[#F97316]" />
                {text.charts.responseLegend}
              </span>
            </div>

            <div className="h-[260px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={chartData}
                  margin={{top: 8, right: 8, left: -18, bottom: 0}}
                >
                  <defs>
                    <linearGradient id="responseGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#F97316" stopOpacity={0.28} />
                      <stop offset="95%" stopColor="#F97316" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    stroke="#E5E7EB"
                    strokeDasharray="3 3"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="month"
                    axisLine={false}
                    tickLine={false}
                    tick={{fill: '#4B5563', fontSize: 12}}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    domain={[15, 60]}
                    tick={{fill: '#4B5563', fontSize: 12}}
                    unit="m"
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderColor: '#E5E7EB',
                      borderRadius: '14px',
                      fontSize: '12px',
                      boxShadow: '0 8px 24px rgba(17, 24, 39, 0.08)',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="responseMinutes"
                    name={text.charts.responseLegend}
                    stroke="#F97316"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#responseGradient)"
                    dot={{r: 3.5, fill: '#F97316', strokeWidth: 2, stroke: '#FFFFFF'}}
                    activeDot={{r: 5.5}}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
