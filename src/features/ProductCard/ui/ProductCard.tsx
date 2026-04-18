import { useCallback, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import classNames from 'classnames';
import styles from './ProductCard.module.css';
import emptyProduct from '../../../shared/assets/images/emptyProduct.svg?url';
import { useProductLike } from '../../../entities/product';
import { useAddToCart } from '../../../shared/hooks/useAddToCart';
import { Price } from '../../../shared/ui/Price';
import { cartSelectors } from '../../../shared/store/slices/cart';
import { useAppSelector } from '../../../shared/store/utils';
import { CartCounter } from '../../../shared/ui/CartCounter';
import { LikeButton } from '../../../shared/ui/LikeButton';

type ProductCardProps = {
	product: Product;
};

export const ProductCard = ({ product }: ProductCardProps) => {
	const [imageLoaded, setImageLoaded] = useState(false);
	const [imageError, setImageError] = useState(false);

	const { discount, price, name, tags, id, images } = product;

	const { isLiked, toggleLike, isLoading } = useProductLike(product);
	const cartProducts = useAppSelector(cartSelectors.getCartProducts);
	const { addProductToCart } = useAddToCart();

	const isProductInCart = useMemo(
		() => cartProducts.some((product) => product.id === id),
		[cartProducts, id]
	);

	const handleImageLoad = useCallback(() => setImageLoaded(true), []);

	const handleImageError = useCallback(() => {
		setImageError(true);
		setImageLoaded(true);
	}, []);

	const handleAddToCart = useCallback(
		() => addProductToCart({ ...product, count: 1 }),
		[addProductToCart, product]
	);

	return (
		<article className={styles.card}>
			<div className={styles.stickyCardTopLeft}>
				{discount > 0 && <span className={styles.discount}>-{discount}%</span>}
				{tags.length > 0 && (
					<span className={classNames(styles.tag, styles.tagNew)}>
						{tags[0]}
					</span>
				)}
			</div>

			<div className={styles.stickyCardTopRight}>
				<LikeButton
					isLiked={isLiked}
					isLoading={isLoading}
					onClick={toggleLike}
				/>
			</div>

			<Link className={styles.link} to={`/products/${id}`}>
				<div className={styles.imageWrapper}>
					{!imageLoaded && !imageError && (
						<div className={classNames(styles.image, styles.skeleton)} />
					)}

					<img
						src={imageError ? emptyProduct : images}
						alt={name}
						className={classNames(styles.image, {
							[styles.hidden]: !imageLoaded && !imageError,
						})}
						loading='lazy'
						onLoad={handleImageLoad}
						onError={handleImageError}
					/>
				</div>

				<div className={styles.cardBottom}>
					<Price price={price} discountPrice={discount} />
					<h3 className={styles.cardName}>{name}</h3>
				</div>
			</Link>

			{isProductInCart ? (
				<CartCounter productId={id} />
			) : (
				<button onClick={handleAddToCart} className={styles.cartButton}>
					В корзину
				</button>
			)}
		</article>
	);
};
