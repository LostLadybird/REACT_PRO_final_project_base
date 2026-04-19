import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../../shared/store';
import { useGetProductQuery } from '../../products';
import { currentProductSelectors, currentProductActions } from '../model';

export const useCurrentProduct = (productId: string) => {
	const dispatch = useAppDispatch();

	const storedProduct = useAppSelector(
		currentProductSelectors.getCurrentProduct
	);
	const isLoading = useAppSelector(
		currentProductSelectors.getCurrentProductLoading
	);
	const error = useAppSelector(currentProductSelectors.getCurrentProductError);

	const {
		data,
		isLoading: isQueryLoading,
		error: queryError,
	} = useGetProductQuery({ id: productId }, { skip: !productId });

	useEffect(() => {
		if (data) {
			dispatch(currentProductActions.setProduct(data));
		}
	}, [data, dispatch]);

	useEffect(() => {
		return () => {
			dispatch(currentProductActions.clearProduct());
		};
	}, [dispatch]);

	return {
		product: storedProduct,
		isLoading: isLoading || isQueryLoading,
		error: error || (queryError as string),
	};
};
