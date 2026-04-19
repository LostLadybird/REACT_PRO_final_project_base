import { useNavigate } from 'react-router-dom';
import { useProducts } from '../../../entities/products';
import { LoadMore } from '../../../features/LoadMore';
import { WithProtection } from '../../../features/WithProtection';
import { WithQuery } from '../../../shared/HOCs/WithQuery';
import { CardList } from '../../../widgets/CardList';
import { Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

const CardListWithQuery = WithQuery(CardList);

export const HomePage = WithProtection(() => {
	const navigate = useNavigate();

	const { products, isLoading, isError, error } = useProducts();

	const handleNavigateToCreateProduct = () => navigate('/create-product');

	const showLoadMore = !isLoading && !isError && products.length > 0;

	return (
		<>
			<Button
				variant='contained'
				startIcon={<AddIcon />}
				onClick={handleNavigateToCreateProduct}
				sx={{
					mb: 2,
					backgroundColor: '#ffe44d',
					color: '#1a1a1a',
					fontWeight: 600,
					'&:hover': {
						backgroundColor: '#ffaa0d',
						color: '#f44336',
					},
				}}>
				Создать товар
			</Button>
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
