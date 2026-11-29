import {ArrowRight, Facebook, Instagram, Linkedin, Mail, Phone} from 'lucide-react';
import {COPY, Language} from '../data/content';

export type FooterModalType = 'about' | 'privacy' | 'contact';

interface FinalCtaFooterSectionProps {
  lang: Language;
  onReportClick: () => void;
  onVolunteerClick: () => void;
  onPartnerClick: () => void;
  onOpenInfo: (type: FooterModalType) => void;
}

export function FinalCtaFooterSection({
  lang,
  onReportClick,
  onVolunteerClick,
  onPartnerClick,
  onOpenInfo,
}: FinalCtaFooterSectionProps) {
  const cta = COPY[lang].finalCta;
  const foot = COPY[lang].footer;

  return (
    <section id="final-cta" className="bg-white pt-16 sm:pt-24 pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Final CTA Card */}
        <div className="rounded-[24px] bg-[#0F766E] px-6 py-12 sm:px-12 sm:py-16 text-white shadow-sm">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-balance text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight leading-tight">
              {cta.headline}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-white/85 leading-relaxed">
              {cta.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={onReportClick}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#F97316] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm hover:bg-[#EA580C] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white min-h-[48px]"
              >
                <span>{cta.btnReport}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onVolunteerClick}
                className="inline-flex items-center justify-center rounded-2xl bg-white px-6 py-3.5 text-sm sm:text-base font-semibold text-[#0F766E] hover:bg-[#FFF7ED] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white min-h-[48px]"
              >
                {cta.btnVolunteer}
              </button>

              <button
                type="button"
                onClick={onPartnerClick}
                className="inline-flex items-center justify-center rounded-2xl border border-white/35 bg-white/10 px-6 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-white/20 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white min-h-[48px]"
              >
                {cta.btnPartner}
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-14 pt-10 border-t border-neutral-200">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            {/* Brand Summary */}
            <div className="md:col-span-5">
              <a
                href="#hero"
                className="inline-flex items-center gap-2.5 text-lg font-bold text-[#111827] font-display"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0F766E] text-white text-xs font-bold">
                  PG
                </span>
                <span>PawGuard BD</span>
              </a>
              <p className="mt-3 max-w-sm text-sm text-[#111827]/70 leading-relaxed">
                {foot.tagline}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium text-[#111827]/65">
                <button
                  type="button"
                  onClick={() => onOpenInfo('contact')}
                  className="inline-flex items-center gap-1.5 hover:text-[#0F766E] transition-colors cursor-pointer"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>help@pawguardbd.org</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenInfo('contact')}
                  className="inline-flex items-center gap-1.5 hover:text-[#0F766E] transition-colors cursor-pointer"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="tabular-nums">+880 1700-000911</span>
                </button>
              </div>
            </div>

            {/* Platform Links */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#111827]/55">
                {foot.linksTitle}
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#111827]/80">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('about')}
                    className="hover:text-[#0F766E] transition-colors cursor-pointer"
                  >
                    {foot.links.about}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onReportClick}
                    className="font-semibold text-[#F97316] hover:text-[#EA580C] transition-colors cursor-pointer"
                  >
                    {foot.links.report}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onVolunteerClick}
                    className="hover:text-[#0F766E] transition-colors cursor-pointer"
                  >
                    {foot.links.volunteer}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onPartnerClick}
                    className="hover:text-[#0F766E] transition-colors cursor-pointer"
                  >
                    {foot.links.partner}
                  </button>
                </li>
              </ul>
            </div>

            {/* Legal, Contact & Socials */}
            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#111827]/55">
                {foot.connectTitle}
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#111827]/80">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('privacy')}
                    className="hover:text-[#0F766E] transition-colors cursor-pointer"
                  >
                    {foot.links.privacy}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfo('contact')}
                    className="hover:text-[#0F766E] transition-colors cursor-pointer"
                  >
                    {foot.links.contact}
                  </button>
                </li>
              </ul>

              {/* Social Links */}
              <div className="mt-5 flex items-center gap-2.5">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="PawGuard BD on Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5F5F5] text-[#111827]/75 hover:bg-[#0F766E] hover:text-white transition-colors"
                >
                  <Facebook className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="PawGuard BD on Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5F5F5] text-[#111827]/75 hover:bg-[#0F766E] hover:text-white transition-colors"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="PawGuard BD on LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5F5F5] text-[#111827]/75 hover:bg-[#0F766E] hover:text-white transition-colors"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-neutral-200/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#111827]/60">
            <p>{foot.copyright}</p>
            <p>Dhaka · Chattogram · Sylhet · Nationwide</p>
          </div>
        </footer>
      </div>
    </section>
  );
}
