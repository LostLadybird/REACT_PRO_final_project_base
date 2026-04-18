import { useCount } from '../hooks/useCount';
import styles from './CartCounter.module.css';

type TCartCounter = {
	productId: string;
};
export const CartCounter = ({ productId }: TCartCounter) => {
	const { count, stock, handleSetCount, handleIncrement, handleDecrement } =
		useCount(productId);

	return (
		<div className={styles.buttonCount}>
			<button onClick={handleDecrement} className={styles.minus}>
				-
			</button>
			<input
				onChange={handleSetCount}
				type='number'
				className={styles.countNum}
				value={count}
			/>
			<button
				onClick={handleIncrement}
				className={styles.plus}
				disabled={count >= stock}>
				+
			</button>
		</div>
	);
};
