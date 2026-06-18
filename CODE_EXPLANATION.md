# 📚 E-Commerce React App — Full Code Explanation

> This guide explains every file and concept in the project, written for beginners.
> We use **React + Context API + useReducer** — a pattern that works *exactly like Redux* but without installing extra packages.

---

## 🗂️ Project Structure

```
src/
├── main.jsx                  ← Entry point (mounts React app)
├── App.jsx                   ← Root component (assembles all sections)
├── App.module.css            ← Layout styles
├── index.css                 ← Global design tokens & resets
│
├── data/
│   └── products.js           ← Product data + Super Coins formula
│
├── context/
│   └── CartContext.jsx       ← Global state (like a Redux store)
│
└── components/
    ├── Header.jsx            ← Sticky top bar showing item count & total
    ├── ProductList.jsx       ← Renders all product cards
    ├── ProductCard.jsx       ← Single product card with Add button
    ├── ShoppingCart.jsx      ← Cart section with total & clear
    ├── CartItem.jsx          ← Single cart row with qty controls
    └── SuperCoins.jsx        ← Rewards section with tier system
```

---

## ⚛️ Key React Concepts Used

| Concept | What it does |
|---|---|
| **JSX** | HTML-like syntax inside JavaScript |
| **Components** | Reusable UI building blocks (functions that return JSX) |
| **Props** | Data passed from parent → child component |
| **useState** | Local state inside a component |
| **useReducer** | Manages complex state (like Redux) |
| **useContext** | Reads global shared state anywhere in the tree |
| **useCallback** | Prevents functions from being recreated on every render |
| **CSS Modules** | Scoped CSS — styles only apply to their own component |

---

## 📁 1. `src/main.jsx` — Entry Point

```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'           // Load global styles

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

**What it does:**
- `ReactDOM.createRoot(...)` — finds the `<div id="root">` in `index.html` and takes control of it
- `<React.StrictMode>` — a wrapper that enables extra warnings during development
- `<App />` — renders the root component which renders everything else
- `import './index.css'` — loads global CSS variables and resets for the whole app

---

## 📁 2. `src/data/products.js` — Data Layer

```js
// A plain JavaScript array — no React needed here
export const INITIAL_PRODUCTS = [
  { id: 1, name: 'Product A', price: 60, emoji: '🎧', category: 'Electronics', ... },
  { id: 2, name: 'Product B', price: 75, emoji: '⌚', category: 'Accessories', ... },
  // ... 6 products total
];
```

**Key concept — `export`:**
By writing `export const`, we make this array available to *import* in any other file.

```js
// Super Coins Formula
export const calculateSuperCoins = (total) => {
  if (total <= 0) return 0;
  return Math.floor(total / 100) * 10;
};
```

**How the formula works:**
```
Total = $165  →  Math.floor(165 / 100) = 1  →  1 × 10 = 10 coins
Total = $250  →  Math.floor(250 / 100) = 2  →  2 × 10 = 20 coins
Total = $350  →  Math.floor(350 / 100) = 3  →  3 × 10 = 30 coins
```

`Math.floor()` rounds **down** so you always earn whole numbers of coins.

---

## 📁 3. `src/context/CartContext.jsx` — Global State (The "Redux" Part)

> This is the most important file. It acts as a **central store** for all cart data.

### 🔑 Why Context API instead of Redux?

| | Redux | Context API + useReducer |
|---|---|---|
| Setup | Install `redux`, `react-redux` | Built into React — zero install |
| Concepts | Store, Actions, Reducers, Dispatch | Same pattern, same concepts |
| Best for | Very large apps | Small-to-medium apps ✅ |

They work the **same way** under the hood!

---

### Step 1 — Create the Context

```jsx
import { createContext, useContext, useReducer, useCallback } from 'react';

const CartContext = createContext(null);
//                               ↑
//          null is the default value when used outside a Provider
```

`createContext()` creates a "container" that can hold data and share it across the **entire component tree** without passing props manually.

---

### Step 2 — The Reducer (like a Redux Reducer)

```jsx
function cartReducer(state, action) {
  switch (action.type) {

    case 'ADD_ITEM': {
      // Check if this product is already in the cart
      const existing = state.find((item) => item.id === action.product.id);
      if (existing) {
        // Already in cart → just increase its quantity
        return state.map((item) =>
          item.id === action.product.id
            ? { ...item, quantity: item.quantity + 1 }  // spread + update
            : item
        );
      }
      // Not in cart → add it with quantity: 1
      return [...state, { ...action.product, quantity: 1 }];
    }

    case 'REMOVE_ITEM':
      // filter() removes the item whose id matches
      return state.filter((item) => item.id !== action.id);

    case 'INCREMENT':
      return state.map((item) =>
        item.id === action.id ? { ...item, quantity: item.quantity + 1 } : item
      );

    case 'DECREMENT':
      return state.map((item) =>
        item.id === action.id
          ? { ...item, quantity: Math.max(1, item.quantity - 1) } // min qty = 1
          : item
      );

    case 'CLEAR':
      return []; // Empty array = empty cart

    default:
      return state; // Unknown action → return state unchanged
  }
}
```

**Rules of a Reducer:**
1. It's a **pure function** — same inputs always produce same output
2. It **never mutates** state directly — it always returns a **new** array/object
3. It takes `(currentState, action)` and returns `newState`

**What is `{ ...item, quantity: item.quantity + 1 }` ?**
This is the **spread operator**. It copies all properties of `item` into a new object, then overrides only `quantity`. The original `item` is NOT changed.

---

### Step 3 — The Provider Component

```jsx
export function CartProvider({ children }) {
  // useReducer is like useState but for complex state
  // cart     = current state (array of cart items)
  // dispatch = function to send actions to the reducer
  const [cart, dispatch] = useReducer(cartReducer, []); // [] = initial state

  // useCallback memoizes functions so they don't re-create on every render
  const addItem = useCallback(
    (product) => dispatch({ type: 'ADD_ITEM', product }), // send action object
    []  // empty deps → never recreate this function
  );

  const removeItem = useCallback(
    (id) => dispatch({ type: 'REMOVE_ITEM', id }),
    []
  );

  const increment = useCallback((id) => dispatch({ type: 'INCREMENT', id }), []);
  const decrement = useCallback((id) => dispatch({ type: 'DECREMENT', id }), []);
  const clearCart  = useCallback(() => dispatch({ type: 'CLEAR' }), []);

  // isInCart depends on [cart] — recreate when cart changes
  const isInCart = useCallback(
    (id) => cart.some((item) => item.id === id),
    [cart]
  );

  // Derived values (computed from cart — not stored separately)
  const total     = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    // Wrap children in the Provider and pass everything as "value"
    <CartContext.Provider
      value={{ cart, addItem, removeItem, increment, decrement, clearCart, isInCart, total, itemCount }}
    >
      {children}  {/* ← renders everything inside <CartProvider>...</CartProvider> */}
    </CartContext.Provider>
  );
}
```

**Data flow diagram:**
```
CartProvider (holds the store)
  │
  ├── dispatch(action) ──→ cartReducer ──→ new state ──→ re-renders
  │
  └── CartContext.Provider value={...}
        │
        ├── Header         (reads: itemCount, total)
        ├── ProductList
        │     └── ProductCard  (reads: addItem, isInCart)
        ├── ShoppingCart   (reads: cart, clearCart, total, itemCount)
        │     └── CartItem     (reads: removeItem, increment, decrement)
        └── SuperCoins     (reads: total)
```

---

### Step 4 — The Custom Hook

```jsx
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
```

This is a **custom hook**. Instead of writing `useContext(CartContext)` in every component, we call `useCart()` — it's cleaner and provides a helpful error message if misused.

**Usage in any component:**
```jsx
const { addItem, cart, total } = useCart();
//     ↑ destructure only what you need
```

---

## 📁 4. `src/App.jsx` — Root Component

```jsx
import { CartProvider } from './context/CartContext';
// ... other imports

function App() {
  return (
    <CartProvider>          {/* ← Wrap EVERYTHING in the Provider */}
      <div className={styles.app}>
        <Header />          {/* Sticky navigation bar */}
        <main>
          <div className={styles.container}>
            <ProductList /> {/* Shows all products */}
            <ShoppingCart />{/* Shows cart items */}
            <SuperCoins />  {/* Shows reward coins */}
          </div>
        </main>
        <footer>...</footer>
      </div>
    </CartProvider>
  );
}
```

**Why wrap everything in `<CartProvider>`?**
Only components *inside* the Provider can access the cart state via `useCart()`. By wrapping the whole app, every component has access.

---

## 📁 5. `src/components/ProductCard.jsx`

```jsx
// Props destructuring: { product } extracts product from the props object
export default function ProductCard({ product }) {
  const { addItem, isInCart } = useCart();   // get functions from global state
  const inCart = isInCart(product.id);        // boolean: is this product in cart?

  return (
    <article id={`product-${product.id}`}>
      <div>{product.emoji}</div>

      <div>
        <span>{product.category}</span>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <span>${product.price}</span>
      </div>

      {/* Dynamic className based on inCart state */}
      <button
        className={`${styles.btn} ${inCart ? styles.btnAdded : styles.btnAdd}`}
        onClick={() => addItem(product)}   // dispatch ADD_ITEM action
      >
        {/* Conditional rendering — show different content based on state */}
        {inCart ? (
          <><span>✓</span> Added</>
        ) : (
          <><span>+</span> Add to Cart</>
        )}
      </button>
    </article>
  );
}
```

**Key concepts:**
- **Props** (`{ product }`) — data passed from `ProductList` to `ProductCard`
- **Conditional rendering** (`inCart ? ... : ...`) — shows different UI based on state
- **Dynamic className** — button color changes depending on cart state
- **Template literals** (`` `product-${product.id}` ``) — creates unique IDs

---

## 📁 6. `src/components/ProductList.jsx`

```jsx
import { INITIAL_PRODUCTS } from '../data/products';
import ProductCard from './ProductCard';

export default function ProductList() {
  return (
    <section>
      <h2>Products</h2>
      <div className={styles.grid}>
        {/* .map() loops over array and returns a component for each item */}
        {INITIAL_PRODUCTS.map((product) => (
          <ProductCard
            key={product.id}   // ← React needs unique key for list items
            product={product}  // ← passes the product object as a prop
          />
        ))}
      </div>
    </section>
  );
}
```

**Why `key={product.id}`?**
React uses `key` to track which items changed in a list. Without it, React can't efficiently update the DOM when items are added/removed. Always use a **unique, stable** value (like a database id).

---

## 📁 7. `src/components/ShoppingCart.jsx`

```jsx
export default function ShoppingCart() {
  const { cart, clearCart, total, itemCount } = useCart();

  // Early return pattern — show empty state when cart is empty
  if (cart.length === 0) {
    return (
      <section>
        <h2>🛒 Shopping Cart</h2>
        <div>Your cart is empty — Add products above!</div>
      </section>
    );
  }

  return (
    <section>
      <h2>🛒 Shopping Cart</h2>

      {/* Render each cart item */}
      <div>
        {cart.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>

      {/* Footer: total + clear button */}
      <div>
        <span>Total: ${total.toFixed(2)}</span>
        <button onClick={clearCart}>🗑️ Clear Cart</button>
      </div>
    </section>
  );
}
```

**Key concepts:**
- **Early return** — if cart is empty, return the empty state JSX immediately
- `total.toFixed(2)` — formats the number to always show 2 decimal places (e.g. `$165.00`)
- `{cart.map(...)}` — renders one `<CartItem>` per item in the cart array

---

## 📁 8. `src/components/CartItem.jsx`

```jsx
export default function CartItem({ item }) {  // item passed as prop from ShoppingCart
  const { removeItem, increment, decrement } = useCart();

  // Derived value: calculated from props, not stored in state
  const subtotal = item.price * item.quantity;

  return (
    <div id={`cart-item-${item.id}`}>
      <div>{item.emoji}</div>

      <div>
        <span>{item.name}</span>
        <span>${item.price} each</span>
      </div>

      {/* Quantity controls */}
      <div>
        <button onClick={() => decrement(item.id)}>−</button>  {/* dispatch DECREMENT */}
        <span>{item.quantity}</span>
        <button onClick={() => increment(item.id)}>+</button>  {/* dispatch INCREMENT */}
      </div>

      <span>${subtotal.toFixed(2)}</span>

      <button onClick={() => removeItem(item.id)}>Remove</button>  {/* dispatch REMOVE_ITEM */}
    </div>
  );
}
```

**Key concepts:**
- Each button calls a dispatcher with `item.id` — the reducer finds and updates the right item
- `() => decrement(item.id)` — arrow function wraps the call so it only runs **on click** (not immediately)
- `subtotal` is a **derived value** — computed on the fly, not stored in state

---

## 📁 9. `src/components/SuperCoins.jsx`

```jsx
// Tier configuration — plain data, not state
const TIER_RULES = [
  { threshold: 500, coins: 60, label: 'Platinum', color: '#a78bfa' },
  { threshold: 300, coins: 35, label: 'Gold',     color: '#f59e0b' },
  { threshold: 200, coins: 25, label: 'Silver',   color: '#94a3b8' },
  { threshold: 100, coins: 10, label: 'Bronze',   color: '#f97316' },
];

// Helper: find the next reward milestone
function getNextMilestone(total) {
  for (const tier of TIER_RULES) {
    if (total < tier.threshold) {
      return { needed: tier.threshold - total, label: tier.label, coins: tier.coins };
    }
  }
  return null; // Already reached max tier
}

export default function SuperCoins() {
  const { total } = useCart();                   // read total from global state
  const coins = calculateSuperCoins(total);       // apply the formula
  const nextMilestone = getNextMilestone(total);  // find next goal

  // Progress bar: how far between current and next milestone?
  const milestones = [100, 200, 300, 500];
  const nextThreshold = milestones.find((m) => total < m) || 500;
  const prevThreshold = milestones[milestones.indexOf(nextThreshold) - 1] || 0;
  const progress = Math.min(
    100,
    ((total - prevThreshold) / (nextThreshold - prevThreshold)) * 100
  );

  return (
    <section>
      {/* Coin badge — glows when coins > 0 */}
      <div className={coins > 0 ? 'coinBadgeActive' : 'coinBadge'}>
        <span>🪙</span>
        <span>{coins}</span>   {/* live coin count updates as cart changes */}
      </div>

      {/* Three-state message */}
      {total === 0   && <p>Add items to start earning!</p>}
      {total > 0 && coins === 0 && <p>Spend ${100 - total} more for 10 coins!</p>}
      {coins > 0     && <p>🎉 You earned {coins} Super Coins!</p>}

      {/* Progress bar */}
      <div style={{ width: `${progress}%` }} />  {/* inline style for dynamic width */}

      {/* Tier cards — highlighted when threshold reached */}
      {TIER_RULES.slice().reverse().map((tier) => (
        <div
          key={tier.label}
          className={total >= tier.threshold ? 'tierEarned' : ''}
          style={{ '--tier-color': tier.color }}  {/* CSS custom property */}
        >
          {tier.label} — {tier.coins} coins at ${tier.threshold}
        </div>
      ))}
    </section>
  );
}
```

**Key concepts:**
- **No local state** — this component only *reads* from global state (`total`)
- **`style={{ width: \`${progress}%\` }}`** — inline dynamic style for the progress bar
- **CSS custom property** `'--tier-color': tier.color` — passes color to CSS using a variable
- **`.slice().reverse()`** — `.slice()` creates a copy (so we don't mutate the original), then `.reverse()` shows Bronze → Silver → Gold → Platinum order

---

## 🔄 Complete Data Flow (How Everything Works Together)

```
User clicks "Add to Cart"
        │
        ▼
ProductCard calls addItem(product)
        │
        ▼
addItem dispatches { type: 'ADD_ITEM', product } to cartReducer
        │
        ▼
cartReducer returns NEW cart array with product added
        │
        ▼
useReducer updates cart state in CartProvider
        │
        ▼
CartContext.Provider re-renders all consumers with new value
        │
        ├── Header re-renders → shows new itemCount & total
        ├── ProductCard re-renders → button changes to "✓ Added"
        ├── ShoppingCart re-renders → shows the new item
        └── SuperCoins re-renders → updates coin count & progress
```

---

## 🆚 Context API vs Redux — Side by Side

Our app uses **Context API + useReducer**. Here's how it maps to Redux:

| Redux Concept | Our Equivalent |
|---|---|
| `createStore()` | `createContext()` + `CartProvider` |
| `reducer` | `cartReducer` function |
| `dispatch(action)` | `dispatch({ type: 'ADD_ITEM', product })` |
| `connect()` / `useSelector()` | `useCart()` custom hook |
| `mapDispatchToProps` | `addItem`, `removeItem` etc. in context value |
| `combineReducers` | Multiple contexts (if needed) |

**If we were to add Redux**, we would:
1. `npm install @reduxjs/toolkit react-redux`
2. Replace `CartContext.jsx` with a `cartSlice.js` (using `createSlice`)
3. Wrap app in `<Provider store={store}>` instead of `<CartProvider>`
4. Use `useSelector` instead of `useCart()` and `useDispatch` instead of our dispatchers

The logic inside the reducer would be **identical** — same switch-case, same immutable updates!

---

## 🎨 CSS Modules Explained

Each component has its own `.module.css` file:

```
ProductCard.jsx          → uses ProductCard.module.css
CartItem.jsx             → uses CartItem.module.css
```

```jsx
// How to use CSS Modules:
import styles from './ProductCard.module.css';

// Apply a class:
<div className={styles.card}>...</div>

// Apply multiple classes dynamically:
<button className={`${styles.btn} ${inCart ? styles.btnAdded : styles.btnAdd}`}>
```

**Why CSS Modules?**
- Class names are **automatically scoped** — `.card` in ProductCard won't clash with `.card` in another component
- Vite transforms `.card` into something like `.ProductCard_card__xK2j` at build time

---

## 🧠 React Hooks Quick Reference

| Hook | Used in | Purpose |
|---|---|---|
| `useReducer(reducer, [])` | `CartContext.jsx` | Manages complex cart state |
| `useContext(CartContext)` | `useCart()` hook | Reads global state |
| `useCallback(fn, deps)` | `CartContext.jsx` | Memoizes dispatch wrappers |

> **`useState` is not used** because `useReducer` handles everything. They are interchangeable for simple values, but `useReducer` is better when multiple related state updates happen together.

---

## 📦 File Summary

| File | Role | React Concepts |
|---|---|---|
| `src/main.jsx` | App entry point | `ReactDOM.createRoot` |
| `src/App.jsx` | Root component | Component composition, Provider pattern |
| `src/context/CartContext.jsx` | Global state store | `createContext`, `useReducer`, `useCallback`, `useContext` |
| `src/data/products.js` | Data + formula | Pure JS — no React |
| `src/components/ProductList.jsx` | Grid of products | `.map()`, `key` prop |
| `src/components/ProductCard.jsx` | Single product | Props, conditional rendering |
| `src/components/ShoppingCart.jsx` | Cart section | Early return, `useCart` |
| `src/components/CartItem.jsx` | Single cart row | Props, derived values, dispatch |
| `src/components/SuperCoins.jsx` | Rewards section | Computed values, dynamic styles |
