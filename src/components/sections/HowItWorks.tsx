'use client';

import { useSiteContent } from '@/lib/site-content/useSiteContent';

export default function HowItWorks() {
  const { content } = useSiteContent();
  const steps = content.howSteps.filter((step) => step.visible !== false);
  return (
    <section id="how-it-works" className="section-padding bg-[#F8F4EC]">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-14"><div className="flex items-center gap-3 mb-4"><div className="w-8 h-px bg-[#C62828]" /><span className="font-display text-[#C62828] text-xs tracking-[0.3em] uppercase">{content.howSectionLabel}</span></div><h2 className="font-display text-[#222222] uppercase" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>{content.howTitleLine1}<br /><span className="text-[#C62828]">{content.howTitleAccent}</span></h2></div>
        <div className="relative"><div className="hidden md:block absolute left-[2.2rem] top-0 bottom-0 w-px bg-gradient-to-b from-[#C62828]/30 via-[#C62828]/10 to-transparent" />
          <div className="space-y-2">{steps.map((step) => <div key={step.id} className="flex gap-6 md:gap-8 group"><div className="flex-shrink-0 flex flex-col items-center"><div className="w-16 h-16 border border-[#E5DED3] bg-[#FFFFFF] group-hover:border-[#C62828]/50 flex items-center justify-center transition-colors duration-200 relative z-10"><span className="font-display text-[#C62828] text-lg font-black">{step.num}</span></div></div><div className="flex-1 pb-8 pt-3"><h3 className="font-display text-[#222222] text-xl uppercase tracking-wide mb-2 group-hover:text-[#C62828] transition-colors">{step.title}</h3><p className="font-body text-[#666] leading-relaxed text-sm">{step.desc}</p></div></div>)}</div>
        </div>
        <div className="mt-10 pt-10 border-t border-[#E5DED3] flex flex-col sm:flex-row items-start sm:items-center gap-6"><div className="flex-1"><p className="font-display text-[#222222] text-xl uppercase tracking-wide">{content.howCtaTitle}</p><p className="font-body text-[#666666] text-sm mt-1">{content.howCtaText}</p></div><a href="#form" className="inline-flex items-center gap-3 font-display text-sm tracking-[0.15em] uppercase px-8 py-4 bg-[#C62828] text-white hover:bg-[#E53935] transition-all duration-200">{content.howCtaButton}</a></div>
      </div>
    </section>
  );
}
