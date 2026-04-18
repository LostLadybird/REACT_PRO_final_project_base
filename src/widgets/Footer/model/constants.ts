import {
	instagramIcon,
	telegramIcon,
	viberIcon,
	vkIcon,
	whatsappIcon,
} from '../../../shared/assets';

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
	{ href: '/#', icon: telegramIcon, alt: 'telegram' },
	{ href: '/#', icon: whatsappIcon, alt: 'whatsapp' },
	{ href: '/#', icon: viberIcon, alt: 'viber' },
	{ href: '/#', icon: instagramIcon, alt: 'instagram' },
	{ href: '/#', icon: vkIcon, alt: 'vk' },
] as const;
