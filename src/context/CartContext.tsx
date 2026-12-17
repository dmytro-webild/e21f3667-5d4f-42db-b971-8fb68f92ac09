/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect, useMemo, type ReactNode } from "react";

export type CartItem = {
  id: string; // unique composite key: productId + variantId/optionLabel + color
  productId: string;
  variantId?: string;
  name: string;
  optionLabel?: string;
  color?: string;
  price: number;
  priceDisplay: string;
  imageSrc: string;
  quantity: number;
};

type AddToCartPayload = {
  productId: string;
  variantId?: string;
  name: string;
  optionLabel?: string;
  color?: string;
  price: number;
  priceDisplay: string;
  imageSrc: string;
};

type CartContextType = {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addToCart: (payload: AddToCartPayload) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
  totalCount: number;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = "nightnest_cart_items_v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);
  const toggleCart = () => setIsOpen((prev) => !prev);

  const addToCart = (payload: AddToCartPayload) => {
    const compositeId = payload.variantId
      ? `${payload.productId}-${payload.variantId}`
      : `${payload.productId}-${payload.optionLabel || "default"}-${payload.color || "default"}`;
    setItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.id === compositeId);
      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + 1,
        };
        return next;
      } else {
        return [
          ...prev,
          {
            id: compositeId,
            productId: payload.productId,
            variantId: payload.variantId,
            name: payload.name,
            optionLabel: payload.optionLabel,
            color: payload.color,
            price: payload.price,
            priceDisplay: payload.priceDisplay,
            imageSrc: payload.imageSrc,
            quantity: 1,
          },
        ];
      }
    });
    setIsOpen(true);
  };

  const removeFromCart = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null)
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  // Calculations
  const totalCount = useMemo(() => {
    return items.reduce((sum, item) => sum + item.quantity, 0);
  }, [items]);

  const subtotal = useMemo(() => {
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [items]);

  // "Buy 3, Get 1 FREE" promotion calculation:
  // For every 4 items in cart, 1 item (cheapest) is free!
  const discount = useMemo(() => {
    if (totalCount < 4) return 0;
    const itemPrices: number[] = [];
    items.forEach((item) => {
      for (let i = 0; i < item.quantity; i++) {
        itemPrices.push(item.price);
      }
    });
    itemPrices.sort((a, b) => a - b);
    const numFreeItems = Math.floor(totalCount / 4);
    let freeAmount = 0;
    for (let i = 0; i < numFreeItems; i++) {
      freeAmount += itemPrices[i] || 0;
    }
    return freeAmount;
  }, [items, totalCount]);

  const shipping = 0;
  const total = Math.max(0, subtotal - discount + shipping);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        openCart,
        closeCart,
        toggleCart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalCount,
        subtotal,
        discount,
        shipping,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
