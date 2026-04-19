import * as yup from 'yup';

export const profileScheme = yup.object({
	name: yup.string().min(2, 'Имя слишком короткое').required('Имя обязательно'),
	about: yup.string(),
	avatar: yup.string().url('Введите корректную ссылку').nullable(),
	email: yup.string().email('Неверный email').required('Email обязателен'),
});

export const passwordScheme = yup.object({
	password: yup
		.string()
		.min(6, 'Пароль должен быть не менее 6 символов')
		.required('Пароль обязателен'),
});
