import { useLocation } from 'react-router-dom';
import { useAppSelector } from '../../../shared/store';
import { isLiked } from '../../../shared/utils';
import { productsSelectors } from '../../product/model';
import { userSelectors } from '../../user';
import { useGetProductsQuery } from '../api';

export const useProducts = () => {
	const { pathname } = useLocation();

	const { searchText, page, perPage, sort } = useAppSelector(
		productsSelectors.getProductsState
	);
	const user = useAppSelector(userSelectors.getUser);

	const isFavoritesPage = pathname === '/favorites';
	const { isLoading, isError, error, data, isFetching } = useGetProductsQuery(
		{
			searchText,
			sort,
			page,
			perPage: isFavoritesPage ? undefined : perPage,
		},
		{
			skip: isFavoritesPage && !user?.id,
		}
	);

	let products = data?.products || [];

	if (isFavoritesPage) {
		products = products.filter((product) => isLiked(product.likes, user?.id));
	}

	const productsCount = data?.length || 0;

	return {
		products,
		isLoading,
		isError,
		isFetching,
		error,
		productsCount,
	};
};
