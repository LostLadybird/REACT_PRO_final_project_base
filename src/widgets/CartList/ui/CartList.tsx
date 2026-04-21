import { Cart } from '../../../features/Cart';
import styles from './CartList.module.css';

type CartListProps = {
	products: CartProduct[];
};
export const CartList = ({ products }: CartListProps) => {
	return (
		<div className={styles.cartList}>
			{products.map((product) => (
				<Cart product={product} key={product.id} />
			))}
		</div>
	);
};
