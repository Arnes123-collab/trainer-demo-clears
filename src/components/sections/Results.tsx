'use client';

import { useTestimonials } from '@/lib/testimonials/useTestimonials';
import { visibleTestimonials } from '@/lib/testimonials/testimonialCore';
import { useSiteContent } from '@/lib/site-content/useSiteContent';

export default function Results() {
  const { content } = useSiteContent();
  const { testimonials } = useTestimonials();
  const visible = visibleTestimonials(testimonials);
  return (
    <section id="results" className="section-padding bg-[#FFFFFF]">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-14 text-center"><div className="mb-4 flex items-center justify-center gap-3"><div className="h-px w-8 bg-[#C62828]" /><span className="font-display text-xs uppercase tracking-[0.3em] text-[#C62828]">{content.resultsSectionLabel}</span><div className="h-px w-8 bg-[#C62828]" /></div><h2 className="font-display uppercase text-[#222222]" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>{content.resultsTitleLine1}<br /><span className="text-[#C62828]">{content.resultsTitleAccent}</span></h2><p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#666]">{content.resultsDescription}</p></div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">{visible.map((item) => <article key={item.id} className="rounded-3xl border border-[#E5DED3] bg-[#F8F4EC] p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">{item.photoUrl ? <div className="mb-5 aspect-[4/3] overflow-hidden rounded-2xl border border-[#E5DED3] bg-white"><img src={item.photoUrl} alt={item.name} className="h-full w-full object-cover" /></div> : null}<div className="mb-5 flex items-start justify-between gap-4"><div><div className="font-display text-2xl font-black uppercase text-[#C62828]">{item.result}</div><div className="mt-1 font-display text-sm uppercase tracking-wider text-[#444]">{item.period}</div></div><div className="flex h-10 w-10 items-center justify-center border border-[#C62828]/20 text-[#C62828]">✓</div></div>{(item.beforeValue || item.afterValue) && <div className="mb-5 grid grid-cols-2 gap-3"><div className="rounded-xl border border-[#E5DED3] bg-white p-3"><div className="text-xs font-bold uppercase tracking-wider text-[#777]">До</div><div className="mt-1 text-lg font-black text-[#222]">{item.beforeValue || '-'}</div></div><div className="rounded-xl border border-[#E5DED3] bg-white p-3"><div className="text-xs font-bold uppercase tracking-wider text-[#777]">После</div><div className="mt-1 text-lg font-black text-[#C62828]">{item.afterValue || '-'}</div></div></div>}<h3 className="font-display text-xl uppercase tracking-wide text-[#222]">{item.name}</h3><p className="mt-3 text-sm leading-relaxed text-[#666]">{item.text}</p><div className="mt-4 flex flex-wrap gap-2">{item.tags.map((tag) => <span key={tag} className="rounded-full border border-[#E5DED3] bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#666]">{tag}</span>)}</div></article>)}</div>
      </div>
    </section>
  );
}
