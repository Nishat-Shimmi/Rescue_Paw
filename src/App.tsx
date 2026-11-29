import {useEffect, useState} from 'react';
import {Navbar} from './components/Navbar';
import {RescueTicker} from './components/RescueTicker';
import {HeroSection} from './components/HeroSection';
import {HowItWorksSection} from './components/HowItWorksSection';
import {CoreFeaturesSection} from './components/CoreFeaturesSection';
import {CitizensVolunteersSection} from './components/CitizensVolunteersSection';
import {SuccessStoriesSection} from './components/SuccessStoriesSection';
import {CommunityImpactSection} from './components/CommunityImpactSection';
import {
  FinalCtaFooterSection,
  FooterModalType,
} from './components/FinalCtaFooterSection';
import {
  InfoModal,
  InfoModalTopic,
  PartnerModal,
  ReportIncidentModal,
  VolunteerModal,
} from './components/Modals';
import {
  DispatchCase,
  INITIAL_DISPATCH_CASES,
  IncidentCategory,
  Language,
} from './data/content';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [cases, setCases] = useState<DispatchCase[]>(INITIAL_DISPATCH_CASES);

  const [reportOpen, setReportOpen] = useState(false);
  const [reportCategory, setReportCategory] = useState<IncidentCategory>('injured');
  const [volunteerOpen, setVolunteerOpen] = useState(false);
  const [partnerOpen, setPartnerOpen] = useState(false);
  const [infoTopic, setInfoTopic] = useState<InfoModalTopic>(null);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuota = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  const openReportModal = (category: IncidentCategory = 'injured') => {
    setReportCategory(category);
    setReportOpen(true);
  };

  const handleAddCase = (newCase: DispatchCase) => {
    setCases((prev) => [newCase, ...prev]);
  };

  const handleUpdateCaseStatus = (
    caseId: string,
    nextStatus: 'assigned' | 'resolved'
  ) => {
    setCases((prev) =>
      prev.map((item) => {
        if (item.id !== caseId) return item;
        if (nextStatus === 'assigned') {
          return {
            ...item,
            status: 'assigned',
            responderEn: 'Assigned · You (Volunteer)',
            responderBn: 'দায়িত্বে · আপনি (স্বেচ্ছাসেবক)',
          };
        }
        return {
          ...item,
          status: 'resolved',
          responderEn: 'Vet treated & marked safe',
          responderBn: 'চিকিৎসা সম্পন্ন ও নিরাপদ',
        };
      })
    );
  };

  const scrollToDispatch = () => {
    document
      .getElementById('citizens-volunteers')
      ?.scrollIntoView({behavior: 'smooth'});
  };

  return (
    <div className="min-h-screen bg-white text-[#111827] flex flex-col">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <Navbar lang={lang} onReportClick={() => openReportModal('injured')} />
      <RescueTicker lang={lang} cases={cases} onCaseClick={scrollToDispatch} />

      <main className="flex-1">
        {/* 1. Hero Section */}
        <HeroSection
          lang={lang}
          onLanguageChange={setLang}
          onReportClick={() => openReportModal('injured')}
          onVolunteerClick={() => setVolunteerOpen(true)}
        />

        {/* 2. How It Works */}
        <HowItWorksSection lang={lang} />

        {/* 3. Core Features */}
        <CoreFeaturesSection
          lang={lang}
          onSelectReportCategory={(cat) => openReportModal(cat)}
          onOpenBiteGuide={() => setInfoTopic('bite')}
          onOpenVolunteer={() => setVolunteerOpen(true)}
        />

        {/* 4. For Citizens & Volunteers */}
        <CitizensVolunteersSection
          lang={lang}
          cases={cases}
          onUpdateCaseStatus={handleUpdateCaseStatus}
          onReportClick={(cat) => openReportModal(cat || 'injured')}
          onVolunteerClick={() => setVolunteerOpen(true)}
        />

        {/* 5. Success Stories */}
        <SuccessStoriesSection
          lang={lang}
          onReportClick={() => openReportModal('injured')}
        />

        {/* 6. Community Impact Data Visualization */}
        <CommunityImpactSection lang={lang} />

        {/* 7. Final CTA + Footer */}
        <FinalCtaFooterSection
          lang={lang}
          onReportClick={() => openReportModal('injured')}
          onVolunteerClick={() => setVolunteerOpen(true)}
          onPartnerClick={() => setPartnerOpen(true)}
          onOpenInfo={(type: FooterModalType) => setInfoTopic(type)}
        />
      </main>

      {/* Interactive Action Modals */}
      <ReportIncidentModal
        open={reportOpen}
        lang={lang}
        initialCategory={reportCategory}
        onClose={() => setReportOpen(false)}
        onSubmitCase={handleAddCase}
      />
      <VolunteerModal
        open={volunteerOpen}
        lang={lang}
        onClose={() => setVolunteerOpen(false)}
      />
      <PartnerModal
        open={partnerOpen}
        lang={lang}
        onClose={() => setPartnerOpen(false)}
      />
      <InfoModal
        topic={infoTopic}
        lang={lang}
        onClose={() => setInfoTopic(null)}
        onReportBite={() => openReportModal('bite')}
      />
    </div>
  );
}
