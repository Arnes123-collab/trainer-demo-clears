-- Trainer Template Basic v1.0
-- Минимальная схема для сохранения настроек сайта, личного бренда и отзывов.

create table if not exists site_settings (
  key text primary key,
  content jsonb not null,
  updated_at timestamptz default now()
);

create table if not exists trainer_brand (
  key text primary key,
  profile jsonb not null,
  updated_at timestamptz default now()
);

create table if not exists testimonials_settings (
  key text primary key,
  testimonials jsonb not null,
  updated_at timestamptz default now()
);
