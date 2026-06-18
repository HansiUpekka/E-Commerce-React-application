import { INITIAL_PRODUCTS } from '../data/products';
import ProductCard from './ProductCard';
import styles from './ProductList.module.css';

export default function ProductList() {
  return (
    <section className={styles.section} id="products-section" aria-label="Products">
      <div className={styles.header}>
        <h2 className={styles.title}>
          <span className={styles.titleIcon}>🛍️</span>
          Products
        </h2>
        <span className={styles.badge}>{INITIAL_PRODUCTS.length} items</span>
      </div>
      <div className={styles.grid}>
        {INITIAL_PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
