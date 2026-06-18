import { createContext, useContext, useReducer, useCallback } from 'react';

const CartContext = createContext(null);

// ─── Reducer ──────────────────────────────────────────────────────────────────
function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.find((item) => item.id === action.product.id);
      if (existing) {
        return state.map((item) =>
          item.id === action.product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...state, { ...action.product, quantity: 1 }];
    }

    case 'REMOVE_ITEM':
      return state.filter((item) => item.id !== action.id);

    case 'INCREMENT':
      return state.map((item) =>
        item.id === action.id ? { ...item, quantity: item.quantity + 1 } : item
      );

    case 'DECREMENT':
      return state.map((item) =>
        item.id === action.id
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item
      );

    case 'CLEAR':
      return [];

    default:
      return state;
  }
}

// ─── Provider ─────────────────────────────────────────────────────────────────
export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);

  const addItem = useCallback(
    (product) => dispatch({ type: 'ADD_ITEM', product }),
    []
  );
  const removeItem = useCallback(
    (id) => dispatch({ type: 'REMOVE_ITEM', id }),
    []
  );
  const increment = useCallback(
    (id) => dispatch({ type: 'INCREMENT', id }),
    []
  );
  const decrement = useCallback(
    (id) => dispatch({ type: 'DECREMENT', id }),
    []
  );
  const clearCart = useCallback(() => dispatch({ type: 'CLEAR' }), []);

  const isInCart = useCallback(
    (id) => cart.some((item) => item.id === id),
    [cart]
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{ cart, addItem, removeItem, increment, decrement, clearCart, isInCart, total, itemCount }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
