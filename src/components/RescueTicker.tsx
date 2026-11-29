import {AlertCircle, CheckCircle2, Radio, UserCheck} from 'lucide-react';
import {DispatchCase, Language} from '../data/content';

interface RescueTickerProps {
  lang: Language;
  cases: DispatchCase[];
  onCaseClick: () => void;
}

export function RescueTicker({lang, cases, onCaseClick}: RescueTickerProps) {
  const label = lang === 'en' ? 'Priority Rescue Feed' : 'জরুরি উদ্ধার আপডেট';

  const getStatusDisplay = (status: DispatchCase['status']) => {
    if (status === 'reported') {
      return {
        text: lang === 'en' ? 'Urgent Dispatch Needed' : 'জরুরি সহায়তা প্রয়োজন',
        color: 'text-[#DC2626]',
        Icon: AlertCircle,
      };
    }
    if (status === 'assigned') {
      return {
        text: lang === 'en' ? 'Volunteer En Route' : 'স্বেচ্ছাসেবক যাচ্ছেন',
        color: 'text-[#0F766E]',
        Icon: UserCheck,
      };
    }
    return {
      text: lang === 'en' ? 'Rescued & Safe' : 'উদ্ধার ও নিরাপদ',
      color: 'text-[#16A34A]',
      Icon: CheckCircle2,
    };
  };

  // Duplicate list seamlessly for smooth continuous scroll
  const tickerItems = [...cases, ...cases];

  return (
    <div
      aria-label={label}
      className="w-full overflow-hidden bg-[#FFFDF9] border-b border-neutral-200/80 text-xs"
    >
      <div className="mx-auto flex h-9 max-w-6xl items-center px-4 sm:px-6">
        {/* Static Left Label */}
        <div className="flex items-center gap-1.5 pr-4 mr-2 border-r border-neutral-200 font-semibold text-[#0F766E] whitespace-nowrap shrink-0">
          <Radio className="h-3.5 w-3.5 text-[#F97316] shrink-0" aria-hidden="true" />
          <span>{label}</span>
        </div>

        {/* Scrolling Track */}
        <div className="ticker-group relative flex-1 overflow-hidden">
          <div className="animate-ticker flex w-max items-center gap-8">
            {tickerItems.map((item, idx) => {
              const statusMeta = getStatusDisplay(item.status);
              const StatusIcon = statusMeta.Icon;

              return (
                <button
                  key={`${item.id}-${idx}`}
                  type="button"
                  onClick={onCaseClick}
                  className="inline-flex items-center gap-2 text-left text-[#111827]/80 hover:text-[#0F766E] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:underline"
                >
                  <StatusIcon
                    className={`h-3.5 w-3.5 shrink-0 ${statusMeta.color}`}
                    aria-hidden="true"
                  />
                  <span className={`font-semibold ${statusMeta.color}`}>
                    {statusMeta.text}
                  </span>
                  <span aria-hidden="true" className="text-[#111827]/30">
                    ·
                  </span>
                  <span className="font-mono tabular-nums font-medium text-[#111827]/65">
                    {item.id}
                  </span>
                  <span className="font-medium text-[#111827]">
                    {lang === 'en' ? item.titleEn : item.titleBn}
                  </span>
                  <span aria-hidden="true" className="text-[#111827]/30">
                    ·
                  </span>
                  <span className="text-[#111827]/60">
                    {lang === 'en' ? item.areaEn : item.areaBn}
                  </span>
                  <span aria-hidden="true" className="text-[#111827]/30">
                    ·
                  </span>
                  <span className="text-[#111827]/55">
                    {lang === 'en' ? item.timeEn : item.timeBn}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
