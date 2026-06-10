'use client';

import { useSiteContent } from '@/lib/site-content/useSiteContent';

export default function WhoIsItFor() {
  const { content } = useSiteContent();
  const forGroups = content.whoItems.filter((item) => item.visible !== false);
  return (
    <section id="for-whom" className="section-padding bg-[#F8F4EC]">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-4"><div className="w-8 h-px bg-[#C62828]" /><span className="font-display text-[#C62828] text-xs tracking-[0.3em] uppercase">{content.whoSectionLabel}</span></div>
          <h2 className="font-display text-[#222222] uppercase" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>{content.whoTitleLine1}<br /><span className="text-[#C62828]">{content.whoTitleAccent}</span></h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-14">
          {forGroups.map((item) => (
            <div key={item.id} className="p-6 bg-[#FFFFFF] border border-[#E5DED3] hover:border-[#C62828]/40 transition-all duration-200 group">
              <div className="text-3xl mb-4">{item.emoji}</div>
              <h3 className="font-display text-[#222222] text-lg uppercase tracking-wide mb-2 group-hover:text-[#C62828] transition-colors">{item.title}</h3>
              <p className="font-body text-[#666] text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
        {content.notForItems.length > 0 && (
          <div className="p-6 bg-[#111] border border-[#E5DED3] border-l-2 border-l-[#CC2200]">
            <p className="font-display text-[#CC2200] text-sm tracking-[0.2em] uppercase mb-4">{content.notForTitle}</p>
            <div className="space-y-2">{content.notForItems.map((item) => <div key={item} className="flex items-center gap-3"><span className="text-[#CC2200] text-lg leading-none">✕</span><span className="font-body text-[#D8D0C4] text-sm">{item}</span></div>)}</div>
          </div>
        )}
      </div>
    </section>
  );
}
