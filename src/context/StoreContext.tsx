import React, { createContext, useContext, useState, useMemo, useCallback } from 'react';
import {
  SIGNATURE_PRODUCTS,
  type Product,
  type JournalArticle,
  type ExperienceItem,
} from '../data/veloraData';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  isCartOpen: boolean;
  isSearchOpen: boolean;
  isAccountOpen: boolean;
  isCheckoutOpen: boolean;
  activeProduct: Product | null;
  activeArticle: JournalArticle | null;
  activeExperience: ExperienceItem | null;
  searchFilterCategory: string;
  toastMessage: string | null;
  totalItems: number;
  subtotal: number;
  setIsCartOpen: (open: boolean) => void;
  setIsSearchOpen: (open: boolean) => void;
  setIsAccountOpen: (open: boolean) => void;
  setIsCheckoutOpen: (open: boolean) => void;
  setActiveProduct: (product: Product | null) => void;
  setActiveArticle: (article: JournalArticle | null) => void;
  setActiveExperience: (exp: ExperienceItem | null) => void;
  setSearchFilterCategory: (cat: string) => void;
  addToCart: (product: Product, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  showToast: (msg: string) => void;
  openShopWithCategory: (category: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([
    { product: SIGNATURE_PRODUCTS[0], quantity: 1 },
  ]);
  const [wishlist, setWishlist] = useState<string[]>(['golden-praline']);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(null);
  const [activeExperience, setActiveExperience] = useState<ExperienceItem | null>(null);
  const [searchFilterCategory, setSearchFilterCategory] = useState<string>('All');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3000);
  }, []);

  const addToCart = useCallback(
    (product: Product, quantity = 1) => {
      setCart((prev) => {
        const existing = prev.find((item) => item.product.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        }
        return [...prev, { product, quantity }];
      });
      showToast(`${product.name} added to your bag`);
    },
    [showToast]
  );

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.product.id !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        showToast(exists ? 'Removed from saved selection' : 'Saved to your wishlist');
        return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      });
    },
    [showToast]
  );

  const openShopWithCategory = useCallback((category: string) => {
    setSearchFilterCategory(category);
    setIsSearchOpen(true);
  }, []);

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart]
  );

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        isCartOpen,
        isSearchOpen,
        isAccountOpen,
        isCheckoutOpen,
        activeProduct,
        activeArticle,
        activeExperience,
        searchFilterCategory,
        toastMessage,
        totalItems,
        subtotal,
        setIsCartOpen,
        setIsSearchOpen,
        setIsAccountOpen,
        setIsCheckoutOpen,
        setActiveProduct,
        setActiveArticle,
        setActiveExperience,
        setSearchFilterCategory,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        showToast,
        openShopWithCategory,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
};
