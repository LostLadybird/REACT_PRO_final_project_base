export {
	type IErrorResponse,
	productsApi,
	useDeleteLikeProductMutation,
	useGetProductQuery,
	useGetProductsQuery,
	useSetLikeProductMutation,
} from './productsApi';

export {
	type ProductsState,
	productsActions,
	productsSelectors,
	productsSlice,
} from './productsSlice';
