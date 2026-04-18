import { memo, useCallback, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import classNames from 'classnames';
import styles from './ProductCard.module.css';
import { emptyProduct } from '../../../shared/assets';
import { useProductLike } from '../../../entities/product';
import { LikeButton, ModalPortal, Price } from '../../../shared/ui';
import {
	CartCounter,
	cartSelectors,
	useAddToCart,
} from '../../../entities/cart';
import { useAppSelector } from '../../../shared/store';
import VisibilityIcon from '@mui/icons-material/Visibility';

type ProductCardProps = {
	product: Product;
};

export const ProductCard = memo(({ product }: ProductCardProps) => {
	const [imageLoaded, setImageLoaded] = useState(false);
	const [imageError, setImageError] = useState(false);
	const [quickViewOpen, setQuickViewOpen] = useState(false);

	const quickViewButtonRef = useRef<HTMLButtonElement>(null);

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

	const handleAddToCart = () => addProductToCart({ ...product, count: 1 });

	const handleQuickViewOpen = () => setQuickViewOpen(true);
	const handleQuickViewClose = () => setQuickViewOpen(false);

	return (
		<article className={styles.card}>
			<ModalPortal
				isOpen={quickViewOpen}
				title={product.name}
				triggerRef={quickViewButtonRef}
				onClose={handleQuickViewClose}>
				<div className={styles.quickViewContent}>
					<img src={product.images} alt={product.name} />
					<Price price={product.price} discountPrice={product.discount} />
					<Link to={`/products/${product.id}`}>Подробнее →</Link>
				</div>
			</ModalPortal>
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
				<button
					ref={quickViewButtonRef}
					onClick={handleQuickViewOpen}
					className={styles.quickView}>
					<VisibilityIcon />
				</button>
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
});

ProductCard.displayName = 'ProductCard';
