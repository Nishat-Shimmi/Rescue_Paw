import {
  Activity,
  ArrowUpRight,
  Camera,
  ShieldAlert,
  Skull,
  Stethoscope,
  Users,
} from 'lucide-react';
import {motion} from 'motion/react';
import {COPY, IncidentCategory, Language} from '../data/content';

interface CoreFeaturesSectionProps {
  lang: Language;
  onSelectReportCategory: (category: IncidentCategory) => void;
  onOpenBiteGuide: () => void;
  onOpenVolunteer: () => void;
}

export function CoreFeaturesSection({
  lang,
  onSelectReportCategory,
  onOpenBiteGuide,
  onOpenVolunteer,
}: CoreFeaturesSectionProps) {
  const t = COPY[lang].features;

  const iconMap = {
    cruelty: ShieldAlert,
    injured: Activity,
    poisoning: Skull,
    bite: Stethoscope,
    evidence: Camera,
    network: Users,
  };

  const handleFeatureClick = (
    id: 'cruelty' | 'injured' | 'poisoning' | 'bite' | 'evidence' | 'network'
  ) => {
    if (id === 'bite') {
      onOpenBiteGuide();
      return;
    }
    if (id === 'network') {
      onOpenVolunteer();
      return;
    }
    if (id === 'evidence') {
      onSelectReportCategory('injured');
      return;
    }
    onSelectReportCategory(id);
  };

  return (
    <section
      id="features"
      className="bg-white py-16 sm:py-24 border-b border-neutral-200/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#0F766E]">{t.kicker}</p>
          <h2 className="mt-2 font-display text-balance text-3xl sm:text-4xl font-bold tracking-tight text-[#111827]">
            {t.title}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#111827]/70 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* 6 Feature Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((item, idx) => {
            const Icon = iconMap[item.id];
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => handleFeatureClick(item.id)}
                initial={{opacity: 0, y: 12}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-40px'}}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between rounded-[20px] bg-[#F5F5F5] p-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFF7ED] hover:shadow-sm border border-transparent hover:border-[#F97316]/30 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#0F766E] shadow-xs group-hover:bg-[#0F766E] group-hover:text-white transition-colors duration-200">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#F97316] opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-150"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold text-[#111827]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#111827]/70 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <span className="mt-5 inline-flex items-center text-xs font-semibold text-[#F97316] group-hover:text-[#EA580C]">
                  {item.actionLabel}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
