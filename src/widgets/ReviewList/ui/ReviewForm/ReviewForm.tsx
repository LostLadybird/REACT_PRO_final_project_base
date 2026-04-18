import { useState, type ChangeEvent } from 'react';
import classNames from 'classnames';
import styles from './ReviewForm.module.css';
import { Rating, SubmitButton } from '../../../../shared/ui';

export const ReviewForm = () => {
	const [reviewText, setReviewText] = useState('');
	const [rating, setRating] = useState(0);

	const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) =>
		setReviewText(e.target.value);

	const handleClick = () => console.log('Отправка: ', { reviewText, rating });

	return (
		<form className={styles.form}>
			<Rating isEdit rating={rating} onChange={setRating} />
			<textarea
				className={classNames(styles['input'], styles['textarea'])}
				name='text'
				id='text'
				placeholder='Напишите текст отзыва'
				value={reviewText}
				onChange={handleChange}></textarea>
			<SubmitButton children='Отправить отзыв' onClick={handleClick} />
		</form>
	);
};
