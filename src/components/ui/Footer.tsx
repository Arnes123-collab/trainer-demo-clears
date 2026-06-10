'use client';

import { instagramUrl, telegramUrl, youtubeUrl, useSiteContent } from '@/lib/site-content/useSiteContent';

export default function Footer() {
  const { content } = useSiteContent();
  const contacts = [
    { label: 'WhatsApp', value: content.phoneDisplay, href: content.whatsappUrl, show: Boolean(content.phoneDisplay) },
    { label: 'Instagram', value: content.instagram, href: instagramUrl(content.instagram), show: Boolean(content.instagram) },
    { label: 'YouTube', value: content.youtube, href: youtubeUrl(content.youtube), show: Boolean(content.youtube) },
    { label: 'Telegram', value: content.telegram, href: telegramUrl(content.telegram), show: Boolean(content.telegram) },
    { label: 'Email', value: content.email, href: `mailto:${content.email}`, show: Boolean(content.email) },
    { label: 'Адрес', value: content.address, href: content.mapUrl || '#', show: Boolean(content.address) },
  ].filter((item) => item.show);
  return (
    <footer id="contacts" className="bg-[#F8F4EC] border-t border-[#E5DED3]">
      <div className="bg-[#FFFFFF] border-b border-[#E5DED3]"><div className="max-w-6xl mx-auto px-4 py-12"><div className="flex items-center gap-3 mb-8"><div className="w-8 h-px bg-[#C62828]"/><span className="font-display text-[#C62828] text-xs tracking-[0.3em] uppercase">{content.contactsSectionLabel}</span></div><h2 className="font-display text-[#222222] uppercase mb-8" style={{fontSize:'clamp(1.8rem, 4vw, 3rem)'}}>{content.contactsTitle}</h2><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl">{contacts.map((item)=><a key={item.label} href={item.href} target={item.href === '#' ? undefined : '_blank'} rel="noopener noreferrer" className="flex items-center gap-4 p-5 bg-[#F8F4EC] border border-[#E5DED3] hover:border-[#C62828]/50 transition-colors duration-200 group"><div className="w-10 h-10 bg-[#C62828]/10 border border-[#C62828]/20 flex items-center justify-center flex-shrink-0 text-[#C62828] font-black">{item.label.slice(0,1)}</div><div><div className="font-display text-[#666666] text-xs tracking-widest uppercase mb-0.5">{item.label}</div><div className="font-body text-[#222222] text-sm group-hover:text-[#C62828] transition-colors break-all">{item.value}</div></div></a>)}</div></div></div>
      <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4"><div className="flex items-center gap-2"><span className="font-display text-[#C62828] text-base tracking-widest uppercase">{content.brandName.split(' ')[0] || 'Fitness'}</span><span className="text-[#D8D0C4]">/</span><span className="font-display text-[#666] text-base tracking-widest uppercase">{content.brandName.split(' ').slice(1).join(' ') || 'Trainer'}</span></div><div className="flex items-center gap-4 font-body text-[#666] text-xs"><span>{content.city}, {content.country}</span><span className="w-1 h-1 rounded-full bg-[#D8D0C4]"/><span>© {content.footerCopyrightYear}</span></div></div>
    </footer>
  );
}
