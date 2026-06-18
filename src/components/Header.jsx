import { useCart } from '../context/CartContext';
import styles from './Header.module.css';

export default function Header() {
  const { itemCount, total } = useCart();

  return (
    <header className={styles.header} role="banner">
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.logo}>🏪</span>
          <div>
            <h1 className={styles.title}>E-Commerce Application</h1>
            <p className={styles.subtitle}>Shop smart, earn Super Coins</p>
          </div>
        </div>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statIcon}>🛒</span>
            <div className={styles.statInfo}>
              <span className={styles.statValue}>{itemCount}</span>
              <span className={styles.statLabel}>Items</span>
            </div>
          </div>
          <div className={styles.divider} />
          <div className={styles.stat}>
            <span className={styles.statIcon}>💰</span>
            <div className={styles.statInfo}>
              <span className={styles.statValue}>${total.toFixed(2)}</span>
              <span className={styles.statLabel}>Total</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
