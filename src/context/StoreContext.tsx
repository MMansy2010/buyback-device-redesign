import React, { createContext, useContext, useState, useCallback, useMemo, useEffect } from 'react';
import { CURRENCY_CONFIG } from '../data/catalog';
import type { CartItem, CurrencyCode, Product } from '../types/store';

export type AppRoute =
  | { page: 'home'; sectionId?: string }
  | { page: 'shop'; category?: string }
  | { page: 'product'; slug: string };

interface StoreContextValue {
  route: AppRoute;
  navigate: (next: AppRoute) => void;
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  formatPrice: (priceInr: number) => string;
  cart: CartItem[];
  cartCount: number;
  cartSubtotalInr: number;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, delta: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  isMobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function parseHashRoute(): AppRoute {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash.startsWith('/product/')) {
    return { page: 'product', slug: decodeURIComponent(hash.replace('/product/', '')) };
  }
  if (hash.startsWith('/shop')) {
    const queryIdx = hash.indexOf('?category=');
    const category = queryIdx !== -1 ? decodeURIComponent(hash.slice(queryIdx + 10)) : undefined;
    return { page: 'shop', category };
  }
  return { page: 'home' };
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<AppRoute>(() => parseHashRoute());
  const [currency, setCurrency] = useState<CurrencyCode>('INR');

  useEffect(() => {
    const onHashChange = () => setRoute(parseHashRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((next: AppRoute) => {
    if (next.page === 'home') {
      window.location.hash = '';
      setRoute(next);
      if (next.sectionId) {
        window.setTimeout(() => {
          const el = document.getElementById(next.sectionId!);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    } else if (next.page === 'shop') {
      window.location.hash = next.category
        ? `/shop?category=${encodeURIComponent(next.category)}`
        : '/shop';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (next.page === 'product') {
      window.location.hash = `/product/${encodeURIComponent(next.slug)}`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setRoute(next);
  }, []);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setCartOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  }, []);

  const formatPrice = useCallback(
    (priceInr: number) => {
      const cfg = CURRENCY_CONFIG[currency];
      const converted = Math.round(priceInr * cfg.rate);
      return new Intl.NumberFormat(cfg.locale, {
        style: 'currency',
        currency,
        maximumFractionDigits: 0,
      }).format(converted);
    },
    [currency]
  );

  const addToCart = useCallback(
    (product: Product) => {
      setCart((prev) => {
        const existing = prev.find((item) => item.product.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
          );
        }
        return [...prev, { product, quantity: 1 }];
      });
      showToast(`Added ${product.name} (${product.grade}) to bag`);
      setCartOpen(true);
    },
    [showToast]
  );

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const cartSubtotalInr = useMemo(
    () => cart.reduce((acc, item) => acc + item.product.priceInr * item.quantity, 0),
    [cart]
  );

  const value = useMemo(
    () => ({
      route,
      navigate,
      currency,
      setCurrency,
      formatPrice,
      cart,
      cartCount,
      cartSubtotalInr,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      isCartOpen,
      setCartOpen,
      isSearchOpen,
      setSearchOpen,
      isMobileMenuOpen,
      setMobileMenuOpen,
      quickViewProduct,
      setQuickViewProduct,
      toastMessage,
      showToast,
    }),
    [
      route,
      navigate,
      currency,
      formatPrice,
      cart,
      cartCount,
      cartSubtotalInr,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      isCartOpen,
      isSearchOpen,
      isMobileMenuOpen,
      quickViewProduct,
      toastMessage,
      showToast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
