import {
	SyntheticEvent,
	useState,
	useOptimistic,
	startTransition,
} from 'react';
import classNames from 'classnames';
import { toast } from 'react-toastify';

import styles from './ReviewForm.module.css';
import reviewStyles from '../ReviewList.module.css';
import { Rating, SubmitButton } from '../../../../shared/ui';
import { useAddReviewMutation } from '../../../../entities/review';
import { useGetUserQuery } from '../../../../entities/user';
import { useGetProductQuery } from '../../../../entities/products';

type TOptimisticReview = Pick<Review, 'id' | 'text' | 'rating'> & {
	createdAt: string;
	user: Pick<BaseUser, 'name'>;
};

interface ReviewFormProps {
	productId: string;
}

export const ReviewForm = ({ productId }: ReviewFormProps) => {
	const [reviewText, setReviewText] = useState('');
	const [rating, setRating] = useState(0);

	const [addReview] = useAddReviewMutation();
	const { refetch } = useGetProductQuery(
		{ id: productId },
		{ skip: !productId }
	);
	const { data: userData } = useGetUserQuery();

	const [optimisticReviews, addOptimisticReview] = useOptimistic<
		TOptimisticReview[],
		TOptimisticReview
	>([], (current, newReview) => [newReview, ...current]);

	const handleReviewText = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
		setReviewText(e.target.value);
	};

	const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
		e.preventDefault();

		if (!reviewText.trim() || rating === 0) {
			toast.warning('Заполните все поля');
			return;
		}

		const tempId = `temp-${Date.now()}`;

		const optimisticReview: TOptimisticReview = {
			id: tempId,
			text: reviewText,
			rating,
			createdAt: new Date().toISOString(),
			user: {
				name: userData?.name || 'Имя пользователя',
			},
		};

		addOptimisticReview(optimisticReview);

		const submittedText = reviewText;
		const submittedRating = rating;

		setReviewText('');
		setRating(0);

		startTransition(async () => {
			try {
				await new Promise((resolve) => setTimeout(resolve, 3000));

				const result = await addReview({
					productId,
					data: { text: submittedText, rating: submittedRating },
				});
				if (result?.data) {
					toast.success('Отзыв добавлен');
					refetch();
				}
			} catch (error) {
				toast.error('Ошибка добавления отзыва');
				console.error(error);
			}
		});
	};

	return (
		<>
			{optimisticReviews.map((review) => (
				<div
					key={review.id}
					className={`${reviewStyles.review} ${reviewStyles.reviewOptimistic}`}>
					<div className={reviewStyles.header}>
						<div className={reviewStyles.name}>{review.user.name}</div>
						<div className={reviewStyles.date}>
							{new Date(review.createdAt).toLocaleDateString('ru-RU')}
						</div>
					</div>
					<Rating rating={review.rating} />
					<p className={reviewStyles.text}>{review.text}</p>
				</div>
			))}

			<form className={styles.form} onSubmit={handleSubmit}>
				<Rating isEdit rating={rating} onChange={setRating} />
				<textarea
					className={classNames(styles.input, styles.textarea)}
					placeholder='Напишите текст отзыва'
					value={reviewText}
					onChange={handleReviewText}
				/>
				<SubmitButton children='Отправить отзыв' />
			</form>
		</>
	);
};
