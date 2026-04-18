import {
	productsSelectors,
	productsActions,
} from '../../../shared/store/slices/products';
import { useAppDispatch, useAppSelector } from '../../../shared/store/utils';

export const useSort = () => {
	const dispatch = useAppDispatch();

	const sort = useAppSelector(productsSelectors.getSort);

	const setSort = (newSort: Sort) => dispatch(productsActions.setSort(newSort));

	return { sort, setSort };
};
