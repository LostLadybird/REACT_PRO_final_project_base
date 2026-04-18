import Instagram from '../../../shared/assets/images/instagram.svg?url';
import Telegram from '../../../shared/assets/images/telegram.svg?url';
import Viber from '../../../shared/assets/images/viber.svg?url';
import Vk from '../../../shared/assets/images/vk.svg?url';
import Whatsapp from '../../../shared/assets/images/whatsapp.svg?url';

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
