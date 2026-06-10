'use client';

import { useSiteContent } from '@/lib/site-content/useSiteContent';

export default function Services() {
  const { content } = useSiteContent();
  const services = content.services.filter((service) => service.visible !== false);
  return (
    <section id="services" className="section-padding bg-[#F8F4EC]">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-4"><div className="w-8 h-px bg-[#C62828]" /><span className="font-display text-[#C62828] text-xs tracking-[0.3em] uppercase">{content.servicesSectionLabel}</span></div>
          <h2 className="font-display text-[#222222] uppercase" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>{content.servicesTitleLine1}<br /><span className="text-[#C62828]">{content.servicesTitleAccent}</span></h2>
        </div>
        <div className="space-y-1">
          {services.map((service) => (
            <div key={service.id} className="group flex flex-col md:flex-row md:items-start gap-6 p-6 md:p-8 bg-[#FFFFFF] border border-[#E5DED3] hover:border-[#C62828]/30 transition-all duration-200">
              <div className="flex-shrink-0"><span className="font-display text-[#C62828]/20 text-5xl font-black group-hover:text-[#C62828]/40 transition-colors">{service.num}</span></div>
              <div className="flex-1">
                <div className="mb-1"><span className="font-display text-[#666666] text-xs tracking-[0.2em] uppercase">{service.subtitle}</span></div>
                <h3 className="font-display text-[#222222] text-2xl uppercase tracking-wide mb-3 group-hover:text-[#C62828] transition-colors">{service.title}</h3>
                <p className="font-body text-[#666] leading-relaxed mb-4">{service.desc}</p>
                <div className="flex flex-wrap gap-2">{service.tags.map((tag) => <span key={tag} className="font-display text-xs tracking-wider uppercase px-3 py-1 border border-[#E5DED3] text-[#666666] group-hover:border-[#C62828]/20 transition-colors">{tag}</span>)}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
