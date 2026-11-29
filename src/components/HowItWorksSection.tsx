import {Camera, CheckCircle2, Eye, HeartHandshake} from 'lucide-react';
import {motion} from 'motion/react';
import {COPY, Language} from '../data/content';

interface HowItWorksSectionProps {
  lang: Language;
}

export function HowItWorksSection({lang}: HowItWorksSectionProps) {
  const t = COPY[lang].howItWorks;
  const stepIcons = [Eye, Camera, HeartHandshake, CheckCircle2];

  return (
    <section
      id="how-it-works"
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

        {/* 4-Step Numbered Timeline */}
        <div className="relative mt-12">
          {/* Desktop Horizontal Connecting Line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-8 left-12 right-12 h-px bg-neutral-200"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {t.steps.map((step, idx) => {
              const Icon = stepIcons[idx];
              return (
                <motion.div
                  key={step.num}
                  initial={{opacity: 0, y: 12}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true, margin: '-40px'}}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative flex flex-col rounded-[20px] bg-[#F5F5F5]/70 p-6 border border-neutral-200/60"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0F766E] text-white shadow-xs">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono tabular-nums text-2xl font-semibold text-[#F97316]">
                      {step.num}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold text-[#111827] leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#111827]/70 leading-relaxed">
                    {step.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
