// Initial products data
export const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: 'Product A',
    price: 60,
    description: 'Premium quality item',
    emoji: '🎧',
    category: 'Electronics',
  },
  {
    id: 2,
    name: 'Product B',
    price: 75,
    description: 'Top-rated bestseller',
    emoji: '⌚',
    category: 'Accessories',
  },
  {
    id: 3,
    name: 'Product C',
    price: 30,
    description: 'Best value pick',
    emoji: '📱',
    category: 'Electronics',
  },
  {
    id: 4,
    name: 'Product D',
    price: 50,
    description: 'Customer favourite',
    emoji: '💻',
    category: 'Computers',
  },
  {
    id: 5,
    name: 'Product E',
    price: 45,
    description: 'Trending this week',
    emoji: '🎮',
    category: 'Gaming',
  },
  {
    id: 6,
    name: 'Product F',
    price: 90,
    description: 'Limited edition',
    emoji: '📷',
    category: 'Photography',
  },
];

/**
 * Calculate super coins earned based on total amount.
 * Rule: earn 10 Super Coins for every $100 spent (proportional).
 */
export const calculateSuperCoins = (total) => {
  if (total <= 0) return 0;
  return Math.floor(total / 100) * 10;
};
