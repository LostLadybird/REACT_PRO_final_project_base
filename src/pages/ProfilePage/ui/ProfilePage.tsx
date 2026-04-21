import classNames from 'classnames';
import { Box } from '@mui/material';
import styles from './ProfilePage.module.css';
import { SubmitButton, FormInput, ButtonBack } from '../../../shared/ui';
import { WithProtection } from '../../../features/WithProtection';
import {
	passwordScheme,
	profileScheme,
	useGetUserQuery,
	UserUpdateDto,
	useUpdateUserMutation,
} from '../../../entities/user';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { toast } from 'react-toastify';

export const ProfilePage = WithProtection(() => {
	const { data: user } = useGetUserQuery();
	const [updateUser] = useUpdateUserMutation();

	const profileForm = useForm({
		resolver: yupResolver(profileScheme),
		defaultValues: {
			name: user?.name || '',
			about: user?.about || '',
			avatar: user?.avatarPath || '',
			email: user?.email || '',
		},
	});

	const passwordForm = useForm({
		resolver: yupResolver(passwordScheme),
		defaultValues: { password: '' },
	});

	const onSubmitProfile = async (data: Partial<UserUpdateDto>) => {
		try {
			await updateUser(data).unwrap();
			toast.success('Данные профиля успешно обновлены');
		} catch (error) {
			console.error(error);
			toast.error('Ошибка при обновлении данных');
		}
	};

	const onSubmitPassword = async (data: { password: string }) => {
		try {
			await updateUser({ password: data.password }).unwrap();
			toast.success('Пароль успешно изменён');
			passwordForm.reset();
		} catch (error) {
			console.error(error);
			toast.error('Ошибка при смене пароля');
		}
	};

	return (
		<>
			<ButtonBack />
			<Box
				sx={{
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
				}}>
				<h1 className={styles.formTitle}>Мои данные</h1>

				<form
					className={styles.form}
					onSubmit={profileForm.handleSubmit(onSubmitProfile)}>
					<div className={styles.formRow}>
						<FormInput
							name='name'
							id='name'
							placeholder='Введите ваше имя'
							register={profileForm.register}
							error={profileForm.formState.errors.name}
						/>
						<FormInput
							name='about'
							id='about'
							placeholder='Описание профессии'
							register={profileForm.register}
							error={profileForm.formState.errors.about}
						/>
					</div>

					<div className={styles.formRow}>
						<FormInput
							name='avatar'
							id='avatar'
							type='url'
							placeholder='Введите ссылку на аватарку'
							register={profileForm.register}
							error={profileForm.formState.errors.avatar}
						/>
						<FormInput
							name='email'
							id='email'
							type='email'
							placeholder='email'
							register={profileForm.register}
							error={profileForm.formState.errors.email}
						/>
					</div>

					<SubmitButton />
				</form>

				<h2 className={styles.formTitle}>Изменить пароль</h2>

				<form
					className={styles.form}
					onSubmit={passwordForm.handleSubmit(onSubmitPassword)}>
					<div className={classNames(styles.formRow, styles.formRowMin)}>
						<FormInput
							name='password'
							id='password'
							type='password'
							placeholder='Новый пароль'
							register={passwordForm.register}
							error={passwordForm.formState.errors.password}
						/>
					</div>

					<SubmitButton />
				</form>
			</Box>
		</>
	);
});
