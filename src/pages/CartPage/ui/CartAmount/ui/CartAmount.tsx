import { useMemo, useCallback } from 'react';
import classNames from 'classnames';
import styles from './CartAmount.module.css';

type CartAmountProps = {
	products: CartProduct[];
};

export const CartAmount = ({ products }: CartAmountProps) => {
	const { totalPrice, totalDiscount, finalPrice } = useMemo(() => {
		const totalPrice = products.reduce((acc, p) => acc + p.price * p.count, 0);
		const totalDiscount = products.reduce(
			(acc, product) => acc + product.discount * product.count,
			0
		);

		return {
			totalPrice,
			totalDiscount,
			finalPrice: totalPrice - totalDiscount,
		};
	}, [products]);

	const handleSubmitCart = useCallback(() => {
		const order = products.map(({ id, count }) => ({ id, count }));
		console.log('Отправка заказа на сервер: ', JSON.stringify(order, null, 2));
	}, [products]);

	return (
		<div className={styles.cartAmount}>
			<h2 className={styles.title}>Ваша корзина</h2>

			<div className={styles.table}>
				<div className={styles.tableRow}>
					<span className={styles.tableTitle}>Товары ({products.length})</span>
					<span className={styles.tableValue}>
						{totalPrice.toLocaleString()} ₽
					</span>
				</div>

				{totalDiscount > 0 && (
					<div className={styles.tableRow}>
						<span className={styles.tableTitle}>Скидка</span>
						<span
							className={classNames(
								styles.tableValue,
								styles.tableValueDiscount
							)}>
							-{totalDiscount.toLocaleString()} ₽
						</span>
					</div>
				)}
			</div>

			<div className={styles.totalCost}>
				<h3 className={styles.totalCostTitle}>Общая стоимость</h3>
				<span className={styles.totalCostValue}>
					{finalPrice.toLocaleString()} ₽
				</span>
			</div>

			<button
				onClick={handleSubmitCart}
				className={classNames(
					styles.button,
					styles.buttonPrimary,
					styles.buttonWide
				)}>
				Оформить заказ
			</button>
		</div>
	);
};
