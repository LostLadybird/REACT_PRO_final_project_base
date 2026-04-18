import styles from './ProfilePage.module.css';
import classNames from 'classnames';
import { ButtonBack } from '../../../shared/ui/ButtonBack';
import { WithProtection } from '../../../shared/store/HOCs/WithProtection';
import { SubmitButton } from '../../../shared/ui/SubmitButton';
import { Box } from '@mui/material';
import { FormInput } from '../../../shared/ui/FormInput';

export const ProfilePage = WithProtection(() => {
	return (
		<>
			<ButtonBack />
			<Box
				sx={{
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
				}}>
				<h1 className={styles['form__title']}>Мои данные</h1>
				<form className={styles.form}>
					<div className={styles['form__row']}>
						<FormInput name='name' id='name' placeholder='Введите ваше имя' />
						<FormInput
							name='about'
							id='about'
							placeholder='Описание профессии'
						/>
					</div>
					<div className={styles['form__row']}>
						<FormInput
							name='avatar'
							id='avatar'
							type='url'
							placeholder='Введите ссылку на аватарку'
						/>
						<FormInput
							name='email'
							id='email'
							type='email'
							placeholder='email'
						/>
					</div>
					<SubmitButton />
				</form>
				<h2 className={styles['form__title']}>Изменить пароль</h2>
				<form className={styles.form}>
					<div
						className={classNames(
							styles['form__row'],
							styles['form__row_min']
						)}>
						<FormInput
							name='password'
							id='password'
							type='password'
							placeholder='Пароль'
						/>
					</div>
					<SubmitButton />
				</form>
			</Box>
		</>
	);
});
