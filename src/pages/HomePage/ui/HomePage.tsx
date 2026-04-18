import { useProducts } from '../../../entities/products';
import { LoadMore } from '../../../features/LoadMore';
import { WithProtection } from '../../../features/WithProtection';
import { WithQuery } from '../../../shared/HOCs/WithQuery';
import { CardList } from '../../../widgets/CardList';

const CardListWithQuery = WithQuery(CardList);

export const HomePage = WithProtection(() => {
	const { products, isLoading, isError, error } = useProducts();

	const showLoadMore = !isLoading && !isError && products.length > 0;

	return (
		<>
			<CardListWithQuery
				title='Лакомства'
				isLoading={isLoading}
				isError={isError}
				products={products}
				error={error}
			/>
			{showLoadMore && <LoadMore />}
		</>
	);
});
