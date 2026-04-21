import styles from './ReviewList.module.css';
import { Rating } from '../../../shared/ui';
import { ReviewForm } from './ReviewForm';
import { currentProductSelectors } from '../../../entities/product';
import { useAppSelector } from '../../../shared/store';
import { useMemo } from 'react';

export const ReviewList = () => {
	const product = useAppSelector(currentProductSelectors.getCurrentProduct);

	const reviews = useMemo(() => product?.reviews || [], [product?.reviews]);

	if (!product) return null;

	return (
		<div className={styles.reviews}>
			{reviews.map((review) => {
				return (
					<div key={review.id} className={styles.review}>
						<div className={styles.header}>
							<div className={styles.name}>{review.user.name}</div>
							<div className={styles.date}>
								{new Date(review.createdAt).toLocaleDateString('ru-RU')}
							</div>
						</div>
						<Rating rating={review.rating} />
						<p className={styles.text}>{review.text}</p>
					</div>
				);
			})}

			<h2 className={styles.title}>Отзыв о товаре {product.name}</h2>

			<ReviewForm productId={product.id} />
		</div>
	);
};
