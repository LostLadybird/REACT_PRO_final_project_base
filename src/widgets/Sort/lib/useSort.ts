import { productsSelectors, productsActions } from '../../../entities/product';
import { useAppDispatch, useAppSelector } from '../../../shared/store';

export const useSort = () => {
	const dispatch = useAppDispatch();

	const sort = useAppSelector(productsSelectors.getSort);

	const setSort = (newSort: Sort) => dispatch(productsActions.setSort(newSort));

	return { sort, setSort };
};
