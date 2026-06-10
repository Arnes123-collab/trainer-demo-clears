export type BrandAssetKey =
  | 'mainPhoto'
  | 'benchPhoto'
  | 'squatPhoto'
  | 'deadliftPhoto'
  | 'clientWorkPhoto'
  | 'achievementGallery';

export type BrandAsset = {
  key: BrandAssetKey;
  label: string;
  description: string;
  imageUrl: string;
};

export type TrainerBrandProfile = {
  coachName: string;
  role: string;
  experience: string;
  bio: string;
  achievements: string[];
  certificates: string[];
  assets: BrandAsset[];
};

export const BRAND_STORAGE_KEY = 'trainer_template_brand_v1';

export const defaultBrandAssets: BrandAsset[] = [
  { key: 'mainPhoto', label: 'Главное фото', description: 'Hero-блок и страница о тренере', imageUrl: '' },
  { key: 'benchPhoto', label: 'Фото жима лёжа', description: 'Блок личного бренда и галерея', imageUrl: '' },
  { key: 'squatPhoto', label: 'Фото приседаний', description: 'Галерея упражнений тренера', imageUrl: '' },
  { key: 'deadliftPhoto', label: 'Фото становой тяги', description: 'Галерея упражнений тренера', imageUrl: '' },
  { key: 'clientWorkPhoto', label: 'Фото работы с клиентами', description: 'Доверие и социальное доказательство', imageUrl: '' },
  { key: 'achievementGallery', label: 'Галерея достижений', description: 'Медали, соревнования, сертификаты', imageUrl: '' },
];

export const defaultBrandProfile: TrainerBrandProfile = {
  coachName: 'Имя тренера',
  role: 'Персональный фитнес-тренер',
  experience: 'Опыт тренерской работы',
  bio:
    'Я помогаю клиентам тренироваться системно, безопасно и с понятной целью: сила, здоровье, техника, снижение веса или подготовка к соревнованиям.',
  achievements: [
    'Опыт персональных тренировок и сопровождения клиентов',
    'Индивидуальный подход под цель, возраст и уровень подготовки',
    'Работа с техникой, силой, снижением веса и профилактикой травм',
    'Возможность онлайн и офлайн формата',
  ],
  certificates: [
    'Сертификаты и документы можно добавить через админ-панель',
    'Фотографии соревнований и достижений готовы к подключению',
  ],
  assets: defaultBrandAssets,
};
