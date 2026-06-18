import { useCart } from '../context/CartContext';
import styles from './CartItem.module.css';

export default function CartItem({ item }) {
  const { removeItem, increment, decrement } = useCart();
  const subtotal = item.price * item.quantity;

  return (
    <div className={styles.item} id={`cart-item-${item.id}`}>
      <div className={styles.emoji}>{item.emoji}</div>

      <div className={styles.info}>
        <span className={styles.name}>{item.name}</span>
        <span className={styles.unitPrice}>${item.price} each</span>
      </div>

      <div className={styles.controls}>
        <button
          id={`decrement-${item.id}`}
          className={styles.qtyBtn}
          onClick={() => decrement(item.id)}
          aria-label={`Decrease quantity of ${item.name}`}
        >
          −
        </button>
        <span className={styles.qty} aria-label={`Quantity: ${item.quantity}`}>
          {item.quantity}
        </span>
        <button
          id={`increment-${item.id}`}
          className={styles.qtyBtn}
          onClick={() => increment(item.id)}
          aria-label={`Increase quantity of ${item.name}`}
        >
          +
        </button>
      </div>

      <span className={styles.subtotal}>${subtotal.toFixed(2)}</span>

      <button
        id={`remove-${item.id}`}
        className={styles.removeBtn}
        onClick={() => removeItem(item.id)}
        aria-label={`Remove ${item.name} from cart`}
      >
        Remove
      </button>
    </div>
  );
}
