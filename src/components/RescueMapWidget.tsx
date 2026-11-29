import {useEffect, useState} from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
} from '@vis.gl/react-google-maps';
import {CheckCircle2, Clock, MapPin, UserCheck} from 'lucide-react';
import {DispatchCase, Language} from '../data/content';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as
  | string
  | undefined;

type StatusFilter = 'all' | 'reported' | 'assigned' | 'resolved';

interface RescueMarkerProps {
  rescueCase: DispatchCase;
  lang: Language;
  isSelected: boolean;
  onSelect: (caseId: string) => void;
  onClose: () => void;
  onUpdateStatus: (caseId: string, nextStatus: 'assigned' | 'resolved') => void;
}

function RescueMarker({
  rescueCase,
  lang,
  isSelected,
  onSelect,
  onClose,
  onUpdateStatus,
}: RescueMarkerProps) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  const pinPalette = {
    reported: {
      background: '#DC2626',
      borderColor: '#991B1B',
      glyphColor: '#FFFFFF',
      statusEn: 'Urgent Report',
      statusBn: 'জরুরি রিপোর্ট',
    },
    assigned: {
      background: '#0F766E',
      borderColor: '#115E59',
      glyphColor: '#FFFFFF',
      statusEn: 'Volunteer Assigned',
      statusBn: 'স্বেচ্ছাসেবক যুক্ত',
    },
    resolved: {
      background: '#16A34A',
      borderColor: '#15803D',
      glyphColor: '#FFFFFF',
      statusEn: 'Resolved & Safe',
      statusBn: 'সমাধান ও নিরাপদ',
    },
  }[rescueCase.status];

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={{lat: rescueCase.lat, lng: rescueCase.lng}}
        onClick={() => onSelect(rescueCase.id)}
        title={`${rescueCase.id}: ${
          lang === 'en' ? rescueCase.titleEn : rescueCase.titleBn
        }`}
      >
        <Pin
          background={pinPalette.background}
          borderColor={pinPalette.borderColor}
          glyphColor={pinPalette.glyphColor}
          scale={isSelected ? 1.25 : 1.05}
        />
      </AdvancedMarker>

      {isSelected && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={onClose}
        >
          <div className="p-1 text-[#111827]">
            <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
              <span className="font-mono tabular-nums text-[#111827]/70">
                {rescueCase.id}
              </span>
              <span
                style={{color: pinPalette.background}}
                className="font-semibold"
              >
                {lang === 'en' ? pinPalette.statusEn : pinPalette.statusBn}
              </span>
            </div>
            <p className="mt-1 text-xs font-bold leading-snug text-[#111827]">
              {lang === 'en' ? rescueCase.titleEn : rescueCase.titleBn}
            </p>
            <p className="mt-0.5 text-[11px] text-[#111827]/70">
              {lang === 'en' ? rescueCase.areaEn : rescueCase.areaBn} ·{' '}
              {lang === 'en' ? rescueCase.timeEn : rescueCase.timeBn}
            </p>
            <p className="mt-1.5 text-[11px] font-medium text-[#0F766E]">
              {lang === 'en' ? rescueCase.responderEn : rescueCase.responderBn}
            </p>

            {rescueCase.status === 'reported' && (
              <button
                type="button"
                onClick={() => onUpdateStatus(rescueCase.id, 'assigned')}
                className="mt-2.5 w-full rounded-lg bg-[#F97316] px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-[#EA580C] transition-colors cursor-pointer"
              >
                {lang === 'en' ? 'Accept Case' : 'কেস গ্রহণ করুন'}
              </button>
            )}
            {rescueCase.status === 'assigned' && (
              <button
                type="button"
                onClick={() => onUpdateStatus(rescueCase.id, 'resolved')}
                className="mt-2.5 w-full rounded-lg bg-[#0F766E] px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-[#115E59] transition-colors cursor-pointer"
              >
                {lang === 'en' ? 'Mark Resolved' : 'সমাধান হয়েছে'}
              </button>
            )}
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function MapViewportController({
  focusedCase,
}: {
  focusedCase: DispatchCase | undefined;
}) {
  const map = useMap();

  useEffect(() => {
    if (!map || !focusedCase) return;
    map.panTo({lat: focusedCase.lat, lng: focusedCase.lng});
  }, [map, focusedCase]);

  return null;
}

interface RescueMapWidgetProps {
  lang: Language;
  cases: DispatchCase[];
  onUpdateCaseStatus: (caseId: string, nextStatus: 'assigned' | 'resolved') => void;
}

export function RescueMapWidget({
  lang,
  cases,
  onUpdateCaseStatus,
}: RescueMapWidgetProps) {
  const [filter, setFilter] = useState<StatusFilter>('all');
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(
    cases[0]?.id ?? null
  );

  const filteredCases =
    filter === 'all' ? cases : cases.filter((c) => c.status === filter);

  const selectedCase = filteredCases.find((c) => c.id === selectedCaseId);

  const labels = {
    en: {
      title: 'Live Community Rescue Map',
      subtitle:
        'Click any pin or report below to inspect active rescue locations and volunteer dispatch coverage across Bangladesh.',
      filters: [
        {id: 'all' as const, label: 'All Active'},
        {id: 'reported' as const, label: 'Urgent'},
        {id: 'assigned' as const, label: 'En Route'},
        {id: 'resolved' as const, label: 'Resolved'},
      ],
      legend: {
        reported: 'Urgent report',
        assigned: 'Volunteer assigned',
        resolved: 'Resolved',
      },
      missingKey:
        'Google Maps API key is not configured yet. Active pins are listed beside this panel.',
    },
    bn: {
      title: 'লাইভ কমিউনিটি রেসকিউ ম্যাপ',
      subtitle:
        'বাংলাদেশজুড়ে সক্রিয় উদ্ধার রিপোর্ট এবং স্বেচ্ছাসেবক কভারেজ দেখতে যেকোনো পিন বা রিপোর্টে ক্লিক করুন।',
      filters: [
        {id: 'all' as const, label: 'সবগুলো'},
        {id: 'reported' as const, label: 'জরুরি'},
        {id: 'assigned' as const, label: 'পথে আছেন'},
        {id: 'resolved' as const, label: 'সমাধান'},
      ],
      legend: {
        reported: 'জরুরি রিপোর্ট',
        assigned: 'স্বেচ্ছাসেবক যুক্ত',
        resolved: 'সমাধান হয়েছে',
      },
      missingKey:
        'Google Maps API কী কনফিগার করা হয়নি। পাশে সক্রিয় কেসের তালিকা দেখুন।',
    },
  }[lang];

  const statusMeta = (status: DispatchCase['status']) => {
    if (status === 'reported') {
      return {
        color: 'text-[#DC2626]',
        dot: 'bg-[#DC2626]',
        Icon: Clock,
      };
    }
    if (status === 'assigned') {
      return {
        color: 'text-[#0F766E]',
        dot: 'bg-[#0F766E]',
        Icon: UserCheck,
      };
    }
    return {
      color: 'text-[#16A34A]',
      dot: 'bg-[#16A34A]',
      Icon: CheckCircle2,
    };
  };

  return (
    <div className="mt-10 rounded-[24px] bg-white p-5 sm:p-7 border border-neutral-200/70 shadow-xs">
      {/* Header + Filter Controls */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-[#0F766E]">
            <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{labels.title}</span>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-[#111827]/70 max-w-2xl">
            {labels.subtitle}
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter map pins by case status"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#F5F5F5] p-1 self-start"
        >
          {labels.filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                setFilter(f.id);
                setSelectedCaseId(null);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                filter === f.id
                  ? 'bg-white text-[#111827] shadow-xs'
                  : 'text-[#111827]/70 hover:text-[#111827]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Map + Case Selector List */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Interactive Google Map Canvas */}
        <div className="lg:col-span-8">
          <div className="h-[340px] w-full overflow-hidden rounded-[18px] border border-neutral-200/80 bg-[#F5F5F5]">
            {MAPS_API_KEY ? (
              <APIProvider
                apiKey={MAPS_API_KEY}
                libraries={['marker']}
                region="BD"
                language={lang === 'bn' ? 'bn' : 'en'}
              >
                <GoogleMap
                  mapId="DEMO_MAP_ID"
                  defaultCenter={{lat: 23.79, lng: 90.385}}
                  defaultZoom={12}
                  gestureHandling="cooperative"
                  mapTypeControl={false}
                  streetViewControl={false}
                  internalUsageAttributionIds={[
                    'gmp_mcp_codeassist_v1_aistudio',
                  ]}
                  className="h-full w-full"
                >
                  <MapViewportController focusedCase={selectedCase} />
                  {filteredCases.map((rescueCase) => (
                    <RescueMarker
                      key={rescueCase.id}
                      rescueCase={rescueCase}
                      lang={lang}
                      isSelected={selectedCaseId === rescueCase.id}
                      onSelect={(id) => setSelectedCaseId(id)}
                      onClose={() => setSelectedCaseId(null)}
                      onUpdateStatus={onUpdateCaseStatus}
                    />
                  ))}
                </GoogleMap>
              </APIProvider>
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-xs text-[#111827]/70">
                <MapPin className="h-7 w-7 text-[#0F766E]" />
                <p>{labels.missingKey}</p>
              </div>
            )}
          </div>

          {/* Clean Map Legend */}
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[#111827]/70">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#DC2626]" />
              {labels.legend.reported}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#0F766E]" />
              {labels.legend.assigned}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#16A34A]" />
              {labels.legend.resolved}
            </span>
          </div>
        </div>

        {/* Interactive Case Pin List */}
        <div className="lg:col-span-4 flex flex-col gap-2.5 max-h-[372px] overflow-y-auto pr-1">
          {filteredCases.map((item) => {
            const meta = statusMeta(item.status);
            const Icon = meta.Icon;
            const active = selectedCaseId === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedCaseId(item.id)}
                className={`w-full rounded-2xl p-3.5 text-left transition-colors border cursor-pointer ${
                  active
                    ? 'bg-[#FFF7ED] border-[#F97316]/45'
                    : 'bg-[#F5F5F5]/85 border-transparent hover:bg-[#F5F5F5]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-mono tabular-nums font-medium text-[#111827]/65">
                    {item.id} · {lang === 'en' ? item.timeEn : item.timeBn}
                  </span>
                  <Icon
                    className={`h-3.5 w-3.5 shrink-0 ${meta.color}`}
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-1 text-xs font-semibold text-[#111827] leading-snug">
                  {lang === 'en' ? item.titleEn : item.titleBn}
                </p>
                <p className="mt-0.5 text-[11px] text-[#111827]/65">
                  {lang === 'en' ? item.areaEn : item.areaBn}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
