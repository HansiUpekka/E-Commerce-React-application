import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import ProductList from './components/ProductList';
import ShoppingCart from './components/ShoppingCart';
import SuperCoins from './components/SuperCoins';
import styles from './App.module.css';

function App() {
  return (
    <CartProvider>
      <div className={styles.app}>
        <Header />
        <main className={styles.main}>
          <div className={styles.container}>
            <ProductList />
            <ShoppingCart />
            <SuperCoins />
          </div>
        </main>
        <footer className={styles.footer}>
          <p>© 2024 E-Commerce Application · Built with React & Vite</p>
        </footer>
      </div>
    </CartProvider>
  );
}

export default App;
