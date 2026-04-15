import { SortParams } from "./types";

	export const SORT_ITEMS: SortParams[] = [
		{
			title: 'Дешевые',
			value: 'low-price',
			href: '#',
		},
		{
			title: 'Дорогие',
			value: 'high-price',
			href: '#',
		},
		{
			title: 'Новые',
			value: 'newest',
			href: '#',
		},
		{
			title: 'Старые',
			value: 'oldest',
			href: '#',
		},
	] as const;