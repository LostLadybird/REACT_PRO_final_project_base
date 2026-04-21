import * as yup from 'yup';

export const scheme = yup.object({
	name: yup.string().required('Название обязательно'),
	description: yup.string().required('Описание обязательно'),
	price: yup
		.number()
		.positive('Цена должна быть положительной')
		.required('Цена обязательна'),
	discount: yup
		.number()
		.min(0, 'Скидка не может быть отрицательной')
		.default(0),
	stock: yup.number().min(0, 'Остаток не может быть отрицательным').default(0),
	images: yup
		.string()
		.url('Введите корректный URL')
		.required('URL изображения обязателен'),
	wight: yup.string().required('Вес обязателен'),
	isPublished: yup.boolean().default(false),
	categoryId: yup.number().required('ID категории обязателен').default(1),
});
