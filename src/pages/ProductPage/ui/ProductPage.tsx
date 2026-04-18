import { useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import classNames from 'classnames';
import styles from './ProductPage.module.css';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import VerifiedIcon from '@mui/icons-material/Verified';
import { ButtonBack, LikeButton, Rating } from '../../../shared/ui';
import { ReviewList } from '../../../widgets/ReviewList';
import { useProductLike } from '../../../entities/product';
import { CartCounter, cartSelectors } from '../../../entities/cart';
import { ProductCartCounter } from '../../../features/ProductCartCounter';
import { useGetProductQuery } from '../../../entities/products';
import { WithProtection } from '../../../features/WithProtection';
import { useAppSelector } from '../../../shared/store';

export const ProductPage = WithProtection(() => {
	const location = useLocation();
	const { pathname } = location;
	const productId = useMemo(() => pathname.split('/').at(-1) || '', [pathname]);

	const cartProducts = useAppSelector(cartSelectors.getCartProducts);
	const { data: product } = useGetProductQuery({ id: productId });
	const {
		isLiked,
		toggleLike,
		isLoading: isLikeLoading,
	} = useProductLike(product!);

	if (!product) {
		return null;
	}

	const { id, name, images, description, price, discount } = product;
	const isProductInCart = !!cartProducts.find((p) => p.id === id);
	const finalPrice = price - discount;

	return (
		<div className={styles.wrapper}>
			<ButtonBack />
			<h1 className={styles.title}>{name}</h1>
			<p className='articul'>
				Артикул: <b>2388907</b>
			</p>
			<Rating rating={3} />

			<div className={styles.product}>
				<div className={styles.imgWrapper}>
					<img src={images} alt={description} />
				</div>

				<div className={styles.desc}>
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

					{isProductInCart ? (
						<CartCounter productId={id} />
					) : (
						<ProductCartCounter product={product} />
					)}

					<div className={styles.likeButton}>
						<LikeButton
							isLiked={isLiked}
							isLoading={isLikeLoading}
							onClick={toggleLike}
						/>
					</div>

					<div className={styles.delivery}>
						<LocalShippingIcon
							sx={{ fontSize: 32, flexShrink: 0, color: '#1a1a1a' }}
						/>
						<div className={styles.deliveryRight}>
							<h3 className={styles.deliveryName}>Доставка по всему Миру!</h3>
							<p className={styles.deliveryText}>
								Доставка курьером —{' '}
								<span className={styles.deliveryBold}>от 399 ₽</span>
							</p>
							<p className={styles.deliveryText}>
								Доставка в пункт выдачи —{' '}
								<span className={styles.deliveryBold}>от 199 ₽</span>
							</p>
						</div>
					</div>

					<div className={styles.delivery}>
						<VerifiedIcon
							sx={{ fontSize: 32, flexShrink: 0, color: '#01a54e' }}
						/>
						<div className={styles.deliveryRight}>
							<h3 className={styles.deliveryName}>Гарантия качества</h3>
							<p className={styles.deliveryText}>
								Если Вам не понравилось качество нашей продукции, мы вернем
								деньги, либо сделаем все возможное, чтобы удовлетворить ваши
								нужды.
							</p>
						</div>
					</div>
				</div>
			</div>

			<div className={styles.box}>
				<h2 className={styles.productTitle}>Описание</h2>
				<p className={styles.subtitle}>{description}</p>

				<h2 className={styles.productTitle}>Характеристики</h2>
				<div className={styles.grid}>
					<div className={styles.naming}>Вес</div>
					<div className={styles.description}>1 шт 120-200 грамм</div>
					<div className={styles.naming}>Цена</div>
					<div className={styles.description}>490 ₽ за 100 грамм</div>
					<div className={styles.naming}>Польза</div>
					<div className={styles.description}>
						<p>
							Большое содержание аминокислот и микроэлементов оказывает
							положительное воздействие на общий обмен веществ собаки.
						</p>
						<p>Способствуют укреплению десен и жевательных мышц.</p>
						<p>
							Развивают зубочелюстной аппарат, отвлекают собаку во время смены
							зубов.
						</p>
						<p>
							Имеет цельную волокнистую структуру, при разжевывание получается
							эффект зубной щетки, лучше всего очищает клыки собак.
						</p>
						<p>Следует учесть высокую калорийность продукта.</p>
					</div>
				</div>
			</div>

			<ReviewList product={product} />
		</div>
	);
});
