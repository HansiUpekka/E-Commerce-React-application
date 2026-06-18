import { useCart } from '../context/CartContext';
import styles from './ProductCard.module.css';

export default function ProductCard({ product }) {
  const { addItem, isInCart } = useCart();
  const inCart = isInCart(product.id);

  return (
    <article className={styles.card} id={`product-${product.id}`}>
      <div className={styles.emoji}>{product.emoji}</div>
      <div className={styles.info}>
        <span className={styles.category}>{product.category}</span>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.description}>{product.description}</p>
        <span className={styles.price}>${product.price}</span>
      </div>
      <button
        id={`add-to-cart-${product.id}`}
        className={`${styles.btn} ${inCart ? styles.btnAdded : styles.btnAdd}`}
        onClick={() => addItem(product)}
        aria-label={inCart ? `${product.name} added to cart` : `Add ${product.name} to cart`}
      >
        {inCart ? (
          <>
            <span className={styles.btnIcon}>✓</span>
            Added
          </>
        ) : (
          <>
            <span className={styles.btnIcon}>+</span>
            Add to Cart
          </>
        )}
      </button>
    </article>
  );
}
