import { memo } from 'react';
import { ProductCard } from '../../../features/ProductCard';
import styles from './CardList.module.css';

type CardListProps = {
	title: string;
	products: Product[];
};
export const CardList = memo(({ title, products }: CardListProps) => {
	if (!products.length) {
		return <h1 className={styles.title}>Товар не найден</h1>;
	}

	return (
		<div className={styles.list}>
			<div className={styles.header}>
				<h2>{title}</h2>
			</div>
			<div className={styles.listItems}>
				{products.map((product) => (
					<ProductCard key={product.id} product={product} />
				))}
			</div>
		</div>
	);
});

CardList.displayName = 'CardList';
