import { Link } from 'react-router-dom';
import classNames from 'classnames';
import { ReactComponent as TrashIcon } from '../../../shared/assets/icons/trash.svg';
import { useAppDispatch } from '../../../shared/store/utils';
import { cartActions } from '../../../shared/store/slices/cart';
import { CartCounter } from '../../../shared/ui/CartCounter';
import styles from './Cart.module.css';

type CartProps = {
	product: CartProduct;
};

export const Cart = ({ product }: CartProps) => {
	const dispatch = useAppDispatch();
	const { id, name, images, price, discount } = product;

	const handleDelete = () => dispatch(cartActions.deleteCartProduct(id));

	const finalPrice = price - discount;

	return (
		<div className={styles.cartItem}>
			<div className={styles.cartItemDesc}>
				<img src={images} alt={name} className={styles.cartItemImage} />

				<div className={styles.cartItemContent}>
					<div className={styles.cartItemRow}>
						<Link className={styles.cartItemTitle} to={`/products/${id}`}>
							<h2>{name}</h2>
						</Link>

						<div className={styles.cartItemControls}>
							<CartCounter productId={id} />

							<div className={styles.cartItemPrice}>
								<div className={classNames(styles.priceBig, styles.priceWrap)}>
									{discount > 0 && (
										<span className={styles.priceOld}>
											{price.toLocaleString()} ₽
										</span>
									)}
									<span
										className={classNames(styles.price, {
											[styles.priceDiscount]: discount > 0,
										})}>
										{finalPrice.toLocaleString()} ₽
									</span>
								</div>
							</div>
						</div>

						<button
							className={styles.cartItemBtnTrash}
							onClick={handleDelete}
							aria-label='Удалить товар'>
							<TrashIcon />
						</button>
					</div>
				</div>
			</div>
		</div>
	);
};
