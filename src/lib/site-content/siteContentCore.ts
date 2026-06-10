import { defaultSiteContent, type SiteContent } from './defaultSiteContent';

export function normalizePhoneRaw(phone: string) {
  return (phone || '').replace(/\D/g, '');
}

export function normalizeInstagram(input: string) {
  const value = (input || '').trim();
  if (!value) return '';
  return value.startsWith('@') ? value : `@${value}`;
}

export function instagramUrl(input: string) {
  const handle = normalizeInstagram(input).replace('@', '');
  return handle ? `https://instagram.com/${handle}` : '#';
}

export function youtubeUrl(input: string) {
  const value = (input || '').trim();
  if (!value) return '#';
  if (value.startsWith('http')) return value;
  const handle = value.replace('@', '');
  return `https://youtube.com/@${handle}`;
}

export function telegramUrl(input: string) {
  const value = (input || '').trim();
  if (!value) return '#';
  if (value.startsWith('http')) return value;
  const handle = value.replace('@', '');
  return `https://t.me/${handle}`;
}

function asArray<T>(value: unknown, fallback: T[]): T[] {
  return Array.isArray(value) ? (value as T[]) : fallback;
}

export function prepareSiteContent(input: SiteContent): SiteContent {
  const phoneRaw = normalizePhoneRaw(input.phoneRaw || input.phoneDisplay);
  const whatsappUrl = input.whatsappUrl?.trim() || (phoneRaw ? `https://wa.me/${phoneRaw}` : defaultSiteContent.whatsappUrl);

  return {
    ...defaultSiteContent,
    ...input,
    phoneDisplay: (input.phoneDisplay || '').trim(),
    phoneRaw,
    whatsappUrl,
    instagram: normalizeInstagram(input.instagram),
    youtube: (input.youtube || '').trim(),
    telegram: (input.telegram || '').trim(),
    email: (input.email || '').trim(),
    mapUrl: (input.mapUrl || '').trim(),
    heroStats: asArray(input.heroStats, defaultSiteContent.heroStats).filter(Boolean),
    aboutValues: asArray(input.aboutValues, defaultSiteContent.aboutValues).filter(Boolean),
    whoItems: asArray(input.whoItems, defaultSiteContent.whoItems).filter(Boolean),
    notForItems: asArray(input.notForItems, defaultSiteContent.notForItems).filter(Boolean),
    services: asArray(input.services, defaultSiteContent.services).filter(Boolean).map((service, index) => ({
      ...service,
      id: service.id || `service-${index + 1}`,
      num: service.num || String(index + 1).padStart(2, '0'),
      tags: Array.isArray(service.tags) ? service.tags.filter(Boolean) : [],
    })),
    tariffs: asArray(input.tariffs, defaultSiteContent.tariffs).filter(Boolean).map((tariff, index) => ({
      ...tariff,
      id: tariff.id || `tariff-${index + 1}`,
      price: Number(tariff.price) || 0,
      usd: Number(tariff.usd) || 0,
      features: Array.isArray(tariff.features) ? tariff.features.filter(Boolean) : [],
    })),
    howSteps: asArray(input.howSteps, defaultSiteContent.howSteps).filter(Boolean).map((step, index) => ({
      ...step,
      id: step.id || `step-${index + 1}`,
      num: step.num || String(index + 1).padStart(2, '0'),
    })),
    formLocationOptions: asArray(input.formLocationOptions, defaultSiteContent.formLocationOptions).filter(Boolean),
    formFrequencyOptions: asArray(input.formFrequencyOptions, defaultSiteContent.formFrequencyOptions).filter(Boolean),
    theme: { ...defaultSiteContent.theme, ...(input.theme || {}) },
  };
}

export function mergeSiteContent(input: Partial<SiteContent> | null | undefined): SiteContent {
  const incoming = input || {};
  return prepareSiteContent({
    ...defaultSiteContent,
    ...incoming,
    theme: { ...defaultSiteContent.theme, ...(incoming.theme || {}) },
  } as SiteContent);
}

export function isDefaultSiteContent(content: SiteContent) {
  return JSON.stringify(content) === JSON.stringify(defaultSiteContent);
}
