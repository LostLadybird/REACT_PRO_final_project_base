import { useCallback, useMemo } from 'react';
import { toast } from 'react-toastify';
import { useAppSelector } from '../../../shared/store/utils';
import {
	useSetLikeProductMutation,
	useDeleteLikeProductMutation,
	IErrorResponse,
} from '../../../shared/store/api/productsApi';
import { userSelectors } from '../../../shared/store/slices/user';

export const useProductLike = (product: Product | undefined) => {
	const accessToken = useAppSelector(userSelectors.getAccessToken);
	const user = useAppSelector(userSelectors.getUser);

	const [setLike, { isLoading: isSettingLike }] = useSetLikeProductMutation();
	const [deleteLike, { isLoading: isDeletingLike }] =
		useDeleteLikeProductMutation();

	const isLiked = useMemo(() => {
		if (!product?.likes || !user?.id) return false;
		return product?.likes?.some((like) => like.userId === user?.id) ?? false;
	}, [product?.likes, user?.id]);

	const toggleLike = useCallback(async () => {
		if (!product?.id) {
			toast.warning('Товар не найден');
			return;
		}
		if (!accessToken) {
			toast.warning('Вы не авторизованы');
			return;
		}

		try {
			const response = isLiked
				? await deleteLike({ id: `${product.id}` })
				: await setLike({ id: `${product.id}` });

			if (response.error) {
				const error = response.error as IErrorResponse;
				toast.error(error.data.message);
			}
		} catch (error) {
			toast.error('Произошла ошибка');
			console.error('Like toggle error:', error);
		}
	}, [accessToken, isLiked, product?.id, setLike, deleteLike]);

	return {
		isLiked,
		toggleLike,
		isLoading: isSettingLike || isDeletingLike,
	};
};
