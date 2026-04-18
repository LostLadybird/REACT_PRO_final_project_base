import styles from './Price.module.css';

type TPriceProps = {
	price: number;
	discountPrice: number;
};

export const Price = ({ price, discountPrice }: TPriceProps) => {
	const finalPrice = price - discountPrice;
	const hasDiscount = discountPrice > 0;

	return (
		<div className={styles.wrap}>
			{hasDiscount && <span className={styles.oldPrice}>{price} ₽</span>}
			<span
				className={`${styles.price} ${hasDiscount ? styles.discountPrice : ''}`}>
				{finalPrice} ₽
			</span>
		</div>
	);
};
