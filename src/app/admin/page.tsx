import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const adminLinks = [
  { href: '/admin/brand', label: 'Личный бренд', stage: 'Фото и биография', note: 'Главное фото тренера, галерея, достижения и сертификаты.' },
  { href: '/admin/site-settings', label: 'Настройки сайта', stage: 'Контент сайта', note: 'Имя тренера, контакты, соцсети, тексты, услуги и тарифы.' },
  { href: '/admin/testimonials', label: 'Отзывы и результаты', stage: 'Доверие', note: 'Отзывы клиентов, кейсы, фото до/после и спортивные результаты.' },
];

export default async function AdminPage() {
  const session = (await cookies()).get('admin_session');
  if (session?.value !== 'true') redirect('/admin/login');

  return (
    <main className="min-h-screen bg-bg-primary p-6 text-text-primary md:p-12">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex flex-col gap-4 border-b border-border-default pb-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.22em] text-accent-gold">Fitness Trainer Template</p>
            <h1 className="mt-2 text-3xl font-extrabold md:text-5xl">Мини-админка сайта</h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-muted">
              Здесь редактируются только коммерческие блоки сайта-визитки: бренд тренера, контакты, услуги, тарифы, отзывы и результаты.
            </p>
          </div>
          <div className="flex gap-3">
            <Link href="/" className="rounded-lg border border-border-default bg-white px-4 py-3 text-xs font-bold uppercase text-text-muted hover:border-accent-gold hover:text-accent-gold">На сайт</Link>
            <form action="/admin/logout" method="post">
              <button className="rounded-lg border border-border-default bg-white px-4 py-3 text-xs font-bold uppercase text-text-muted hover:border-accent-gold hover:text-accent-gold">Выйти</button>
            </form>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {adminLinks.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-2xl border border-border-default bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-accent-gold hover:shadow-md">
              <div className="text-xs font-bold uppercase tracking-wider text-text-muted">{item.stage}</div>
              <div className="mt-2 text-xl font-extrabold text-text-primary">{item.label}</div>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">{item.note}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
