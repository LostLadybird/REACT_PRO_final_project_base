import { yupResolver } from '@hookform/resolvers/yup';
import {
	Box,
	Stack,
	Alert,
	TextField,
	InputAdornment,
	FormControlLabel,
	Switch,
	Button,
	CircularProgress,
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useCreateProductMutation } from '../../../entities/products/api/productsApi';
import { scheme, TFormData } from '../model';
import { useNavigate } from 'react-router-dom';

export const CreateProductForm = () => {
	const [createProduct, { isLoading, isError, error }] =
		useCreateProductMutation();

	const navigate = useNavigate();

	const {
		control,
		handleSubmit,
		reset,
		formState: { errors, isDirty },
	} = useForm<TFormData>({
		resolver: yupResolver(scheme),
		defaultValues: {
			name: '',
			description: '',
			price: 0,
			discount: 0,
			stock: 0,
			images: '',
			wight: '',
			isPublished: false,
			categoryId: 1,
		},
	});

	const onSubmit = async (data: TFormData) => {
		try {
			const productData = {
				...data,
				tags: [] as [],
			};

			await createProduct(productData).unwrap();
			toast.success(`Товар "${data.name}" успешно создан!`);
			reset();
			navigate('/products');
		} catch (err) {
			toast.error('Ошибка при создании товара');
			console.error(err);
		}
	};

	return (
		<Box
			component='form'
			onSubmit={handleSubmit(onSubmit)}
			sx={{ maxWidth: 600, mx: 'auto', p: 3 }}>
			<Stack spacing={2}>
				<h2>Создание нового товара</h2>

				{isError && (
					<Alert severity='error'>
						{error && 'data' in error
							? (error.data as any)?.message
							: 'Ошибка при создании товара'}
					</Alert>
				)}

				<Controller
					name='name'
					control={control}
					render={({ field }) => (
						<TextField
							{...field}
							label='Название товара'
							error={!!errors.name}
							helperText={errors.name?.message}
							fullWidth
						/>
					)}
				/>

				<Controller
					name='description'
					control={control}
					render={({ field }) => (
						<TextField
							{...field}
							label='Описание'
							error={!!errors.description}
							helperText={errors.description?.message}
							multiline
							rows={3}
							fullWidth
						/>
					)}
				/>

				<Controller
					name='price'
					control={control}
					render={({ field }) => (
						<TextField
							{...field}
							label='Цена'
							type='number'
							error={!!errors.price}
							helperText={errors.price?.message}
							slotProps={{
								input: {
									endAdornment: (
										<InputAdornment position='end'>₽</InputAdornment>
									),
								},
							}}
							fullWidth
							onChange={(e) => field.onChange(Number(e.target.value))}
						/>
					)}
				/>

				<Controller
					name='discount'
					control={control}
					render={({ field }) => (
						<TextField
							{...field}
							label='Скидка'
							type='number'
							error={!!errors.discount}
							helperText={errors.discount?.message}
							slotProps={{
								input: {
									endAdornment: (
										<InputAdornment position='end'>₽</InputAdornment>
									),
								},
							}}
							fullWidth
							onChange={(e) => field.onChange(Number(e.target.value))}
						/>
					)}
				/>

				<Controller
					name='stock'
					control={control}
					render={({ field }) => (
						<TextField
							{...field}
							label='Количество на складе'
							type='number'
							error={!!errors.stock}
							helperText={errors.stock?.message}
							fullWidth
							onChange={(e) => field.onChange(Number(e.target.value))}
						/>
					)}
				/>

				<Controller
					name='images'
					control={control}
					render={({ field }) => (
						<TextField
							{...field}
							label='URL изображения'
							error={!!errors.images}
							helperText={errors.images?.message}
							fullWidth
						/>
					)}
				/>

				<Controller
					name='wight'
					control={control}
					render={({ field }) => (
						<TextField
							{...field}
							label='Вес'
							error={!!errors.wight}
							helperText={errors.wight?.message}
							fullWidth
						/>
					)}
				/>

				<Controller
					name='categoryId'
					control={control}
					render={({ field }) => (
						<TextField
							{...field}
							label='ID категории'
							type='number'
							error={!!errors.categoryId}
							helperText={errors.categoryId?.message}
							fullWidth
							onChange={(e) => field.onChange(Number(e.target.value))}
						/>
					)}
				/>

				<Controller
					name='isPublished'
					control={control}
					render={({ field }) => (
						<FormControlLabel
							control={<Switch {...field} checked={field.value} />}
							label='Опубликовать товар'
						/>
					)}
				/>

				<Stack direction='row' spacing={2}>
					<Button
						type='submit'
						variant='contained'
						disabled={isLoading || !isDirty}
						sx={{ flex: 1 }}>
						{isLoading ? <CircularProgress size={24} /> : 'Создать товар'}
					</Button>

					<Button
						type='button'
						variant='outlined'
						onClick={() => reset()}
						disabled={isLoading}>
						Очистить
					</Button>
				</Stack>
			</Stack>
		</Box>
	);
};
