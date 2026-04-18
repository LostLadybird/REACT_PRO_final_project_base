import classNames from 'classnames';
import styles from './ReviewList.module.css';
import { Rating } from '../../../shared/ui/Rating';
import { ReviewForm } from './ReviewForm/ReviewForm';

type ReviewListProps = {
	product: Product;
};

export const ReviewList = ({ product }: ReviewListProps) => {
	return (
		<div className={styles.reviews}>
			{product.reviews.map((review) => (
				<div className={styles.review} key={review.id}>
					<div className={styles.header}>
						<div className={styles.name}>{review.user.name}</div>
						<div className={styles.date}>
							{new Date(review.createdAt).toLocaleDateString('ru-RU')}
						</div>
					</div>
					<Rating rating={review.rating} />
					<p className={styles.text}>{review.text}</p>
				</div>
			))}

			<h2>Отзыв о товаре {product.name}</h2>
			<ReviewForm />
		</div>
	);
};
