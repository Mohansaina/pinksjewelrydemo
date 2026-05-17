// ============================================
// STORE — Reactive Global State (Pub/Sub)
// ============================================

const listeners = new Map();
let state = {
  currency: localStorage.getItem('pj_currency') || 'USD',
  cart: JSON.parse(localStorage.getItem('pj_cart') || '[]'),
  cartOpen: false,
  mobileMenuOpen: false,
  filterDrawerOpen: false,
  activeFilters: {
    metal: [],
    goldColor: [],
    stone: [],
    caratTier: [],
    shape: [],
    collection: [],
    category: [],
  },
  sort: 'featured',
};

export function getState() {
  return state;
}

export function setState(updates) {
  const prev = { ...state };
  state = { ...state, ...updates };
  
  // Persist cart
  if (updates.cart !== undefined) {
    localStorage.setItem('pj_cart', JSON.stringify(state.cart));
  }
  if (updates.currency !== undefined) {
    localStorage.setItem('pj_currency', state.currency);
  }
  
  // Notify listeners
  for (const [key, fns] of listeners) {
    if (updates[key] !== undefined && updates[key] !== prev[key]) {
      fns.forEach(fn => fn(state[key], prev[key]));
    }
  }
  // Notify wildcard listeners
  if (listeners.has('*')) {
    listeners.get('*').forEach(fn => fn(state, prev));
  }
}

export function subscribe(key, fn) {
  if (!listeners.has(key)) listeners.set(key, []);
  listeners.get(key).push(fn);
  return () => {
    const fns = listeners.get(key);
    const idx = fns.indexOf(fn);
    if (idx > -1) fns.splice(idx, 1);
  };
}

// ── Cart Helpers ──
export function addToCart(item) {
  const cart = [...state.cart];
  const key = `${item.productId}-${item.metal}-${item.goldColor}-${item.stone}-${item.shape}-${item.carat}-${item.size}`;
  const existing = cart.find(c => c.key === key);
  if (existing) {
    existing.qty += item.qty || 1;
  } else {
    cart.push({ ...item, key, qty: item.qty || 1 });
  }
  setState({ cart });
}

export function removeFromCart(key) {
  setState({ cart: state.cart.filter(c => c.key !== key) });
}

export function updateCartQty(key, qty) {
  if (qty <= 0) return removeFromCart(key);
  const cart = state.cart.map(c => c.key === key ? { ...c, qty } : c);
  setState({ cart });
}

export function getCartCount() {
  return state.cart.reduce((sum, item) => sum + item.qty, 0);
}

export function getCartSubtotal() {
  return state.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
}

export function toggleCart(open) {
  setState({ cartOpen: open !== undefined ? open : !state.cartOpen });
}
