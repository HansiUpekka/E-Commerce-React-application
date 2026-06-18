import { useCart } from '../context/CartContext';
import CartItem from './CartItem';
import styles from './ShoppingCart.module.css';

export default function ShoppingCart() {
  const { cart, clearCart, total, itemCount } = useCart();

  if (cart.length === 0) {
    return (
      <section className={styles.section} id="cart-section" aria-label="Shopping Cart">
        <div className={styles.header}>
          <h2 className={styles.title}>
            <span className={styles.titleIcon}>🛒</span>
            Shopping Cart
          </h2>
          <span className={styles.badge}>0 items</span>
        </div>
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>🛒</div>
          <p className={styles.emptyText}>Your cart is empty</p>
          <p className={styles.emptySubtext}>Add products above to get started!</p>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.section} id="cart-section" aria-label="Shopping Cart">
      <div className={styles.header}>
        <h2 className={styles.title}>
          <span className={styles.titleIcon}>🛒</span>
          Shopping Cart
        </h2>
        <span className={styles.badge}>{itemCount} {itemCount === 1 ? 'item' : 'items'}</span>
      </div>

      <div className={styles.items}>
        {cart.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>

      <div className={styles.footer}>
        <div className={styles.totalRow}>
          <span className={styles.totalLabel}>Total Amount</span>
          <span className={styles.totalAmount}>${total.toFixed(2)}</span>
        </div>
        <button
          id="clear-cart-btn"
          className={styles.clearBtn}
          onClick={clearCart}
          aria-label="Clear all items from cart"
        >
          🗑️ Clear Cart
        </button>
      </div>
    </section>
  );
}
