import styles from './CartPage.module.css';
import { useAppSelector } from '../../../shared/store/utils';
import { cartSelectors } from '../../../shared/store/slices/cart';
import { CartAmount } from './CartAmount';
import { CartList } from '../../../widgets/CartList';

export const CartPage = () => {
	const products = useAppSelector(cartSelectors.getCartProducts);

	if (!products.length) {
		return <h1 className={styles.title}>Товаров нет в корзине</h1>;
	}

	return (
		<div className={styles.content}>
			<div className={styles.container}>
				<div className={styles.contentCart}>
					<div className={styles.cartTitle}>
						<span>{products.length}</span> в корзине
					</div>
					<CartList products={products} />
					<CartAmount products={products} />
				</div>
			</div>
		</div>
	);
};
