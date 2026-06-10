export type SiteTariff = {
  id: string;
  name: string;
  price: number;
  usd?: number;
  duration: string;
  badge: string;
  description: string;
  features: string[];
  featured?: boolean;
  visible?: boolean;
};

export type SiteService = {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  desc: string;
  tags: string[];
  visible?: boolean;
};

export type SiteCard = {
  id: string;
  emoji?: string;
  title: string;
  desc: string;
  visible?: boolean;
};

export type SiteStep = {
  id: string;
  num: string;
  title: string;
  desc: string;
  visible?: boolean;
};

export type SiteStat = {
  id: string;
  num: string;
  label: string;
  visible?: boolean;
};

export type FormOption = {
  value: string;
  label: string;
};

export type ThemeSettings = {
  bgPrimary: string;
  cardBg: string;
  textPrimary: string;
  textMuted: string;
  accent: string;
  success: string;
  warning: string;
};

export type SiteContent = {
  coachName: string;
  brandName: string;
  specialization: string;
  experienceBadge: string;
  experienceText: string;
  phoneDisplay: string;
  phoneRaw: string;
  whatsappUrl: string;
  instagram: string;
  youtube: string;
  telegram: string;
  email: string;
  address: string;
  mapUrl: string;
  country: string;
  city: string;
  freeLessonText: string;
  heroTitle: string;
  heroSubtitle: string;
  heroNote: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  heroBottomNote: string;
  heroImageCaptionTitle: string;
  heroImageCaptionText: string;
  heroStats: SiteStat[];
  aboutTitle: string;
  aboutSubtitle: string;
  bio: string;
  aboutAudienceText: string;
  signatureText: string;
  aboutValues: SiteCard[];
  whoSectionLabel: string;
  whoTitleLine1: string;
  whoTitleAccent: string;
  whoItems: SiteCard[];
  notForTitle: string;
  notForItems: string[];
  servicesSectionLabel: string;
  servicesTitleLine1: string;
  servicesTitleAccent: string;
  services: SiteService[];
  pricingTitle: string;
  pricingSubtitle: string;
  pricingPaymentNote: string;
  tariffs: SiteTariff[];
  howSectionLabel: string;
  howTitleLine1: string;
  howTitleAccent: string;
  howSteps: SiteStep[];
  howCtaTitle: string;
  howCtaText: string;
  howCtaButton: string;
  resultsSectionLabel: string;
  resultsTitleLine1: string;
  resultsTitleAccent: string;
  resultsDescription: string;
  formSectionLabel: string;
  formTitleLine1: string;
  formTitleAccent: string;
  formDescription: string;
  formSuccessTitle: string;
  formSuccessText: string;
  formWhatsappMessageIntro: string;
  formLocationOptions: FormOption[];
  formFrequencyOptions: FormOption[];
  contactsSectionLabel: string;
  contactsTitle: string;
  footerCopyrightYear: string;
  theme: ThemeSettings;
};

export const defaultSiteContent: SiteContent = {
  coachName: 'Имя тренера',
  brandName: 'FITNESS TRAINER',
  specialization: 'Силовая подготовка',
  experienceBadge: '10+',
  experienceText: 'опыт тренерской работы',
  phoneDisplay: '+7 700 000 00 00',
  phoneRaw: '77000000000',
  whatsappUrl: 'https://wa.me/77000000000',
  instagram: 'trainer.instagram',
  youtube: '',
  telegram: '',
  email: '',
  address: 'Ваш адрес или район города',
  mapUrl: '',
  country: 'Казахстан',
  city: 'Ваш город',
  freeLessonText: 'Первое занятие бесплатно',
  heroTitle: 'Персональные тренировки под вашу цель',
  heroSubtitle: 'Силовые тренировки, коррекция техники, снижение веса и поддержка здоровья суставов под контролем тренера.',
  heroNote: 'Онлайн и офлайн · Индивидуальный подход · Первая консультация',
  heroCtaPrimary: 'Записаться бесплатно',
  heroCtaSecondary: 'О тренере',
  heroBottomNote: 'Жим лёжа · Пауэрлифтинг · Здоровые суставы',
  heroImageCaptionTitle: 'Тренерский опыт',
  heroImageCaptionText: 'Индивидуальный подход под цель клиента',
  heroStats: [
    { id: 'experience', num: '10+', label: 'Лет опыта', visible: true },
    { id: 'clients', num: '40+', label: 'Клиенты', visible: true },
    { id: 'trial', num: '1', label: 'Бесплатное занятие', visible: true },
  ],
  aboutTitle: 'Тренирую осознанно. Работаю на результат.',
  aboutSubtitle: 'О тренере',
  bio: 'Я помогаю клиентам тренироваться системно, безопасно и с понятной целью: сила, здоровье, техника, снижение веса или подготовка к старту.',
  aboutAudienceText: 'Основная аудитория - люди, которые хотят стать сильнее, улучшить форму и тренироваться без хаоса. Подход тренера - практичный, цифры понятные, нагрузка управляемая.',
  signatureText: 'Ваш персональный тренер',
  aboutValues: [
    { id: 'safe-result', title: 'Результат без травм', desc: 'Методика строится вокруг техники, дозировки нагрузки и восстановления суставов.', visible: true },
    { id: 'individual', title: 'Индивидуальный подход', desc: 'Программа составляется под цель, возраст, уровень, оборудование и ограничения клиента.', visible: true },
    { id: 'system', title: 'Системный прогресс', desc: 'Тренировки строятся не случайно, а по понятной системе с контролем нагрузки.', visible: true },
  ],
  whoSectionLabel: 'Кому подходит',
  whoTitleLine1: 'Это для тебя,',
  whoTitleAccent: 'если...',
  whoItems: [
    { id: 'strength', emoji: '💪', title: 'Хочешь стать сильнее', desc: 'Никогда не поднимал тяжести или давно не тренировался. Хочешь начать безопасно и системно.', visible: true },
    { id: 'joints', emoji: '🦵', title: 'Есть боли в суставах', desc: 'Беспокоят плечи, колени или поясница. Хочешь тренироваться без вреда для тела.', visible: true },
    { id: 'age', emoji: '📅', title: 'Тебе 40+', desc: 'Понимаешь: тело работает иначе. Нужен тренер, который строит программу под особенности.', visible: true },
    { id: 'place', emoji: '🏠', title: 'Зал или дом', desc: 'Тренируешься в зале или дома - программа под твои условия и оборудование.', visible: true },
    { id: 'plan', emoji: '🎯', title: 'Нужен план', desc: 'Устал от хаоса и случайных тренировок. Хочешь чёткую систему с прогрессом.', visible: true },
    { id: 'sport', emoji: '⚡', title: 'Силовой спорт', desc: 'Интересует жим, приседания или становая тяга. Хочешь работать над техникой и результатом.', visible: true },
  ],
  notForTitle: 'Это НЕ подойдёт, если:',
  notForItems: ['Ты ищешь быстрый результат без усилий', 'Ты не готов слушать тренера и работать системно', 'Ты хочешь случайные тренировки без цели'],
  servicesSectionLabel: 'Услуги',
  servicesTitleLine1: 'Что я',
  servicesTitleAccent: 'предлагаю',
  services: [
    { id: 'bench', num: '01', title: 'Жим лёжа', subtitle: 'Техника и результат', desc: 'Разбираем технику жима с нуля или улучшаем существующую. Программа на увеличение результата без травм плеч и запястий.', tags: ['Техника', 'Прогрессия нагрузки', 'Здоровье плеч'], visible: true },
    { id: 'powerlifting', num: '02', title: 'Пауэрлифтинг', subtitle: 'Жим · Присед · Тяга', desc: 'Подготовка по трём движениям. Соревновательный или любительский уровень. Безопасная работа с суставами.', tags: ['3 движения', 'Периодизация', 'Безопасность'], visible: true },
    { id: 'strength40', num: '03', title: 'Силовая 40+', subtitle: 'Здоровье и долголетие', desc: 'Программа для людей после 40. Фокус на укреплении суставов, поясницы и общей физической силе.', tags: ['40+ лет', 'Суставы', 'Поясница · Колени'], visible: true },
    { id: 'online', num: '04', title: 'Онлайн-ведение', subtitle: 'Удалённо по всему Казахстану', desc: 'Программа, контроль прогресса и корректировки. Связь через WhatsApp.', tags: ['WhatsApp', 'Дневник', 'Корректировки'], visible: true },
  ],
  pricingTitle: 'Выбери свой формат работы',
  pricingSubtitle: 'Выберите удобный формат: разовая консультация, персональные тренировки или онлайн-сопровождение.',
  pricingPaymentNote: 'Оплата: Kaspi / наличные',
  tariffs: [
    { id: 'free_lesson', name: 'Бесплатное занятие', price: 0, usd: 0, duration: '1 занятие', badge: 'Старт', description: 'Первое занятие бесплатно - чтобы оценить технику, боли, уровень подготовки и понять, подходит ли формат работы.', features: ['1 пробное занятие', 'Оценка техники', 'Первичная рекомендация', 'Онлайн или офлайн'], visible: true },
    { id: 'plan_month', name: 'План на месяц', price: 6000, usd: 15, duration: '4 недели', badge: 'Месяц', description: 'Готовый тренировочный план на 4 недели для самостоятельной работы с понятной структурой.', features: ['План на месяц', '3-5 тренировок в неделю', 'Упражнения, подходы, повторы', 'Понятный формат в WhatsApp'], featured: true, visible: true },
    { id: 'full_online_month', name: 'Полное онлайн ведение', price: 40000, usd: 85, duration: '1 месяц', badge: 'Ведение', description: 'Полное онлайн-ведение: план, отчёты, корректировки, связь и разбор техники.', features: ['1 месяц сопровождения', 'Корректировки по отчётам', 'Видеоразбор техники', 'Поддержка в WhatsApp'], visible: true },
  ],
  howSectionLabel: 'Как проходит работа',
  howTitleLine1: 'Шесть шагов',
  howTitleAccent: 'к результату',
  howSteps: [
    { id: 'request', num: '01', title: 'Оставь заявку', desc: 'Заполни форму ниже или напиши в WhatsApp. Это займёт 5 минут.', visible: true },
    { id: 'call', num: '02', title: 'Разговор с тренером', desc: 'Обсудим твои цели, здоровье и возможности. Составим первичный план.', visible: true },
    { id: 'trial', num: '03', title: 'Первое бесплатное занятие', desc: 'Одно бесплатное занятие. Постановка техники и оценка исходного уровня.', visible: true },
    { id: 'program', num: '04', title: 'Программа под тебя', desc: 'Составляю индивидуальную программу с учётом твоих особенностей и целей.', visible: true },
    { id: 'training', num: '05', title: 'Тренировки и прогресс', desc: 'Работаем по плану. Я слежу за прогрессом и корректирую нагрузку.', visible: true },
    { id: 'result', num: '06', title: 'Результат', desc: 'Сила, здоровье суставов и уверенность в каждом подходе. Долгосрочно.', visible: true },
  ],
  howCtaTitle: 'Готов начать?',
  howCtaText: 'Первый шаг занимает 5 минут.',
  howCtaButton: 'Оставить заявку',
  resultsSectionLabel: 'Отзывы и результаты',
  resultsTitleLine1: 'Реальные кейсы',
  resultsTitleAccent: 'учеников',
  resultsDescription: 'Эти карточки редактируются через админку: можно менять текст, результат, период, теги, фото и скрывать лишние кейсы.',
  formSectionLabel: 'Записаться',
  formTitleLine1: 'Оставь заявку -',
  formTitleAccent: 'начнём вместе',
  formDescription: 'Заполни форму - тренер свяжется с тобой в течение 24 часов.',
  formSuccessTitle: 'Заявка отправлена!',
  formSuccessText: 'Я свяжусь с тобой в течение 24 часов по WhatsApp. Если хочешь - можешь написать сам прямо сейчас.',
  formWhatsappMessageIntro: 'Здравствуйте! Хочу оставить заявку на тренировку.',
  formLocationOptions: [
    { value: 'gym', label: 'Тренажёрный зал' },
    { value: 'home', label: 'Дом' },
    { value: 'both', label: 'Зал и дома' },
  ],
  formFrequencyOptions: [
    { value: '2', label: '2 раза в неделю' },
    { value: '3', label: '3 раза в неделю' },
    { value: '4', label: '4 раза в неделю' },
    { value: '5+', label: '5+ раз в неделю' },
  ],
  contactsSectionLabel: 'Контакты',
  contactsTitle: 'Напиши мне прямо сейчас',
  footerCopyrightYear: '2026',
  theme: {
    bgPrimary: '#F8F4EC',
    cardBg: '#FFFFFF',
    textPrimary: '#222222',
    textMuted: '#666666',
    accent: '#C62828',
    success: '#2E7D32',
    warning: '#F9A825',
  },
};

export const SITE_CONTENT_STORAGE_KEY = 'trainer_template_site_content_v2';
