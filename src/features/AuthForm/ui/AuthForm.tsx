import { FC, ReactNode } from 'react';
import { Link as RouterLink, useNavigate, useLocation } from 'react-router-dom';
import {
	Avatar,
	Box,
	Button,
	Container,
	Link,
	TextField,
	Typography,
} from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { yupResolver } from '@hookform/resolvers/yup';
import { AnyObjectSchema } from 'yup';
import { getMessageFromError } from '../../../shared/utils';
import { userActions } from '../../../entities/user';
import { useAppDispatch } from '../../../shared/store';

export interface AuthFormValues {
	email: string;
	password: string;
}

interface AuthResponse {
	user: {
		id: string;
		email: string;
	};
	accessToken: string;
}

interface AuthFormProps {
	title: string;
	submitButtonText: string;
	linkText: string;
	linkTo: string;
	schema: AnyObjectSchema;
	isSubmitting: boolean;
	onSubmit: (values: AuthFormValues) => Promise<AuthResponse>;
	children?: ReactNode;
}

export const AuthForm: FC<AuthFormProps> = ({
	title,
	submitButtonText,
	linkText,
	linkTo,
	schema,
	isSubmitting,
	onSubmit,
	children,
}) => {
	const dispatch = useAppDispatch();
	const navigate = useNavigate();
	const location = useLocation();

	const {
		control,
		handleSubmit,
		formState: { errors, isValid, isSubmitted },
	} = useForm<AuthFormValues>({
		defaultValues: {
			email: '',
			password: '',
		},
		resolver: yupResolver(schema),
	});

	const submitHandler: SubmitHandler<AuthFormValues> = async (values) => {
		try {
			const response = await onSubmit(values);

			dispatch(userActions.setUser(response.user));
			dispatch(
				userActions.setAccessToken({ accessToken: response.accessToken })
			);

			toast.success(
				title === 'Sign In'
					? 'Вы успешно авторизованы!'
					: 'Вы успешно зарегистрированы!'
			);

			if (location.state?.from) {
				return navigate(location.state.from);
			}

			navigate('/');
		} catch (error) {
			toast.error(
				getMessageFromError(
					error,
					title === 'Sign In'
						? 'Не известная ошибка при авторизации пользователя'
						: 'Не известная ошибка при регистрации пользователя'
				)
			);
		}
	};

	return (
		<Container component='main' maxWidth='xs'>
			<Box
				sx={{
					marginTop: 8,
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
				}}>
				<Avatar sx={{ m: 1, bgcolor: 'secondary.main' }}>
					<LockOutlinedIcon />
				</Avatar>
				<Typography component='h1' variant='h5'>
					{title}
				</Typography>
				<Box
					component='form'
					onSubmit={handleSubmit(submitHandler)}
					noValidate
					sx={{ my: 1 }}>
					<Controller
						name='email'
						control={control}
						render={({ field }) => (
							<TextField
								margin='normal'
								label='Email Address'
								type='email'
								fullWidth
								required
								autoComplete='email'
								error={!!errors.email?.message}
								helperText={errors.email?.message}
								{...field}
							/>
						)}
					/>
					<Controller
						name='password'
						control={control}
						render={({ field }) => (
							<TextField
								label='Password'
								type='password'
								error={!!errors.password?.message}
								helperText={errors.password?.message}
								margin='normal'
								fullWidth
								required
								{...field}
							/>
						)}
					/>

					{children}

					<Button
						type='submit'
						disabled={isSubmitted && (!isValid || isSubmitting)}
						loading={isSubmitting}
						fullWidth
						variant='contained'
						sx={{ mt: 3, mb: 2 }}>
						{submitButtonText}
					</Button>
					<Box sx={{ display: 'flex', justifyContent: 'center', flexGrow: 1 }}>
						<Link component={RouterLink} to={linkTo}>
							{linkText}
						</Link>
					</Box>
				</Box>
			</Box>
		</Container>
	);
};
