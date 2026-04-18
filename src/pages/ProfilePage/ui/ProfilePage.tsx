import classNames from 'classnames';
import { Box } from '@mui/material';
import styles from './ProfilePage.module.css';
import { SubmitButton, FormInput, ButtonBack } from '../../../shared/ui';
import { WithProtection } from '../../../features/WithProtection';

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
				<h1 className={styles.formTitle}>Мои данные</h1>

				<form className={styles.form}>
					<div className={styles.formRow}>
						<FormInput name='name' id='name' placeholder='Введите ваше имя' />
						<FormInput
							name='about'
							id='about'
							placeholder='Описание профессии'
						/>
					</div>

					<div className={styles.formRow}>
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

				<h2 className={styles.formTitle}>Изменить пароль</h2>

				<form className={styles.form}>
					<div className={classNames(styles.formRow, styles.formRowMin)}>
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
