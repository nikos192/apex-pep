"use client";

import React, { createContext, useContext, useState, useEffect, useMemo } from "react";
import { getCartPricing } from "@/lib/order";
import type { CartItem } from "@/lib/types";

interface CartContextType {
  cart: ReturnType<typeof getCartPricing>;
  addItem: (item: CartItem) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = "apex-labs-cart";

function loadCartItemsFromStorage(): CartItem[] {
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    if (stored) {
      const items = JSON.parse(stored)?.items;
      if (Array.isArray(items)) {
        return items.filter((item) =>
          typeof item?.productId === "string" && Number.isSafeInteger(item.quantity) && item.quantity > 0
        );
      }
    }
  } catch (error) {
    console.error("Error loading cart from storage:", error);
  }

  return [];
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const cart = useMemo(() => getCartPricing(items), [items]);

  // Hydrate from localStorage on mount
  useEffect(() => {
    setItems(loadCartItemsFromStorage());
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (error) {
      console.error("Error saving cart to storage:", error);
    }
  }, [cart, isHydrated]);

  const addItem = (newItem: CartItem) => {
    setItems((previous) => {
      if (previous.some((item) => item.productId === newItem.productId)) {
        return previous.map((item) =>
          item.productId === newItem.productId
            ? { ...item, quantity: item.quantity + newItem.quantity }
            : item
        );
      }
      return [...previous, newItem];
    });
  };

  const removeItem = (productId: string) => {
    setItems((previous) => previous.filter((item) => item.productId !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }

    setItems((previous) =>
      previous.map((item) =>
        item.productId === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  return (
    <CartContext.Provider
      value={{ cart, addItem, removeItem, updateQuantity, clearCart, isCartOpen, openCart: () => setIsCartOpen(true), closeCart: () => setIsCartOpen(false) }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
