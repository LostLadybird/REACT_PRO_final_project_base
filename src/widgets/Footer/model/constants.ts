import Instagram from '../../../shared/assets/images/instagram.svg';
import Telegram from '../../../shared/assets/images/telegram.svg';
import Viber from '../../../shared/assets/images/viber.svg';
import Vk from '../../../shared/assets/images/vk.svg';
import Whatsapp from '../../../shared/assets/images/whatsapp.svg';

export const CATALOG_LINKS = [
  { href: '/catalogue', label: 'Каталог' },
  { href: '/catalogue', label: 'Акции' },
  { href: '/catalogue', label: 'Новости' },
  { href: '/catalogue', label: 'Отзывы' },
];

export const INFO_LINKS = [
  { href: '/catalogue', label: 'Оплата и доставка' },
  { href: '/catalogue', label: 'Часто спрашивают' },
  { href: '/catalogue', label: 'Обратная связь' },
  { href: '/catalogue', label: 'Контакты' },
];

export const SOCIALS = [
  { href: '/#', icon: Telegram, alt: 'telegram' },
  { href: '/#', icon: Whatsapp, alt: 'whatsapp' },
  { href: '/#', icon: Viber, alt: 'viber' },
  { href: '/#', icon: Instagram, alt: 'instagram' },
  { href: '/#', icon: Vk, alt: 'vk' },
] as const;