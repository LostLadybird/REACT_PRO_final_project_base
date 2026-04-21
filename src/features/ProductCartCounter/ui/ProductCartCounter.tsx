import { useAddToCart } from '../../../entities/cart';
import { useCount } from '../lib';
import styles from './ProductCartCounter.module.css';

type ProductCartCounterProps = {
  product: Product;
};

export const ProductCartCounter = ({ product }: ProductCartCounterProps) => {
  const { count, handleCount, handleCountMinus, handleCountPlus } = useCount();
  const { addProductToCart } = useAddToCart();

  return (
    <div className={styles.wrapper}>
      <div className={styles.counter}>
        <button className={styles.counterBtn} onClick={handleCountMinus}>
          −
        </button>
        <input
          type="number"
          className={styles.counterInput}
          value={count}
          onChange={handleCount}
        />
        <button className={styles.counterBtn} onClick={handleCountPlus}>
          +
        </button>
      </div>
      <button
        onClick={() => addProductToCart({ ...product, count })}
        className={styles.addButton}
      >
        В корзину
      </button>
    </div>
  );
};