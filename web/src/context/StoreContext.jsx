import {
  createContext, useCallback, useContext, useEffect, useMemo, useRef, useState,
} from 'react';
import { api } from '../lib/api';
import { cartKey, cartSubtotal, cartCount } from '../lib/format';
import { useAuth } from './AuthContext';

const CART_KEY = 'aurelia.cart';
const WISH_KEY = 'aurelia.wishlist';

const read = (key, fallback) => {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const write = (key, value) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable — cart simply won't persist */
  }
};

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const { user } = useAuth();
  const [cart, setCart] = useState(() => read(CART_KEY, []));
  const [wishlist, setWishlist] = useState(() => read(WISH_KEY, []));
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickView, setQuickView] = useState(null);
  const [toasts, setToasts] = useState([]);
  const timers = useRef({});

  useEffect(() => write(CART_KEY, cart), [cart]);
  useEffect(() => write(WISH_KEY, wishlist), [wishlist]);

  // Merge a guest wishlist into the signed-in account once it is known.
  useEffect(() => {
    if (!user) return undefined;
    let cancelled = false;
    (async () => {
      try {
        const server = await api.wishlist();
        if (cancelled) return;
        const serverSlugs = server.map((p) => p.slug);
        const local = read(WISH_KEY, []);
        setWishlist(Array.from(new Set([...local, ...serverSlugs])));
        local.filter((slug) => !serverSlugs.includes(slug)).forEach((slug) => {
          api.addWish(slug).catch(() => {});
        });
      } catch {
        /* offline: keep the local wishlist */
      }
    })();
    return () => { cancelled = true; };
  }, [user]);

  useEffect(() => {
    const locked = cartOpen || searchOpen || Boolean(quickView);
    document.body.classList.toggle('is-locked', locked);
    return () => document.body.classList.remove('is-locked');
  }, [cartOpen, searchOpen, quickView]);

  useEffect(() => () => Object.values(timers.current).forEach(clearTimeout), []);

  const toast = useCallback((message) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { id, message }]);
    timers.current[id] = setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
      delete timers.current[id];
    }, 3200);
  }, []);

  const addToCart = useCallback((product, { quantity = 1, size, color, silent = false } = {}) => {
    const item = {
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: (product.images || [])[0],
      size: size || (product.sizes || [])[0] || '',
      color: color || (product.colors || [])[0]?.name || '',
      quantity,
    };
    const key = cartKey(item);
    setCart((prev) => {
      const found = prev.find((i) => cartKey(i) === key);
      if (found) {
        return prev.map((i) => (cartKey(i) === key
          ? { ...i, quantity: Math.min(20, i.quantity + quantity) }
          : i));
      }
      return [...prev, item];
    });
    if (!silent) {
      setCartOpen(true);
      toast(`${product.name} added to your bag`);
    }
  }, [toast]);

  const updateQuantity = useCallback((key, quantity) => {
    setCart((prev) => prev
      .map((i) => (cartKey(i) === key ? { ...i, quantity: Math.max(0, Math.min(20, quantity)) } : i))
      .filter((i) => i.quantity > 0));
  }, []);

  const removeItem = useCallback((key) => {
    setCart((prev) => prev.filter((i) => cartKey(i) !== key));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const isWished = useCallback((slug) => wishlist.includes(slug), [wishlist]);

  const toggleWish = useCallback((slug, name) => {
    const has = wishlist.includes(slug);
    setWishlist((prev) => (has ? prev.filter((s) => s !== slug) : [...prev, slug]));
    if (user) {
      (has ? api.removeWish(slug) : api.addWish(slug)).catch(() => {});
    }
    toast(has ? 'Removed from your wishlist' : `${name || 'Piece'} saved to your wishlist`);
    return !has;
  }, [wishlist, user, toast]);

  const value = useMemo(() => ({
    cart,
    cartCount: cartCount(cart),
    cartSubtotal: cartSubtotal(cart),
    addToCart,
    updateQuantity,
    removeItem,
    clearCart,
    wishlist,
    isWished,
    toggleWish,
    cartOpen,
    setCartOpen,
    openCart: () => setCartOpen(true),
    closeCart: () => setCartOpen(false),
    searchOpen,
    setSearchOpen,
    openSearch: () => setSearchOpen(true),
    closeSearch: () => setSearchOpen(false),
    quickView,
    setQuickView,
    toasts,
    toast,
  }), [cart, addToCart, updateQuantity, removeItem, clearCart, wishlist, isWished, toggleWish,
    cartOpen, searchOpen, quickView, toasts, toast]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
};
