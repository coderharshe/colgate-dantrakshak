'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCT_DATA } from '@/data/product';
import { CartItem, PackSize } from '@/types';

interface CartContextValue {
  items: CartItem[];
  isDrawerOpen: boolean;
  totalItems: number;
  verifiedSubtotalInr: number | null;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (packSize: PackSize, quantity?: number) => void;
  updateQuantity: (packSizeId: string, quantity: number) => void;
  removeItem: (packSizeId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = 'colgate_pdr_cart_v1';

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[];
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
    } catch {
      // Ignore malformed storage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore quota errors
    }
  }, [items, hydrated]);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addItem = useCallback((packSize: PackSize, quantity = 1) => {
    const safeQty = Math.max(1, Math.min(20, quantity));
    setItems((prev) => {
      const existing = prev.find((i) => i.packSize.id === packSize.id);
      if (existing) {
        return prev.map((i) =>
          i.packSize.id === packSize.id
            ? { ...i, quantity: Math.min(20, i.quantity + safeQty) }
            : i
        );
      }
      return [
        ...prev,
        {
          productId: PRODUCT_DATA.id,
          productName: PRODUCT_DATA.name,
          packSize,
          quantity: safeQty,
        },
      ];
    });
  }, []);

  const updateQuantity = useCallback((packSizeId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.packSize.id !== packSizeId));
      return;
    }
    const clamped = Math.min(20, quantity);
    setItems((prev) =>
      prev.map((i) => (i.packSize.id === packSizeId ? { ...i, quantity: clamped } : i))
    );
  }, []);

  const removeItem = useCallback((packSizeId: string) => {
    setItems((prev) => prev.filter((i) => i.packSize.id !== packSizeId));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const totalItems = useMemo(
    () => items.reduce((acc, item) => acc + item.quantity, 0),
    [items]
  );

  const verifiedSubtotalInr = useMemo(() => {
    if (items.length === 0) return 0;
    const hasUnverified = items.some((i) => i.packSize.verifiedPriceInr === null);
    if (hasUnverified) return null;
    return items.reduce(
      (sum, item) => sum + (item.packSize.verifiedPriceInr ?? 0) * item.quantity,
      0
    );
  }, [items]);

  const value = useMemo(
    () => ({
      items,
      isDrawerOpen,
      totalItems,
      verifiedSubtotalInr,
      openDrawer,
      closeDrawer,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [
      items,
      isDrawerOpen,
      totalItems,
      verifiedSubtotalInr,
      openDrawer,
      closeDrawer,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
