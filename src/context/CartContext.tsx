"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Product } from "@/data/catalog";

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  title: string;
  categoryName: string;
  image: string;
  price: number;
  originalPrice?: number;
  color: string;
  colorHex: string;
  size: string;
  quantity: number;
}

export interface OrderRecord {
  orderId: string;
  createdAt: string;
  customerName: string;
  phone: string;
  email?: string;
  deliveryZone: "inside_dhaka" | "outside_dhaka";
  district: string;
  address: string;
  note?: string;
  paymentMethod: "cod" | "bkash" | "card";
  paymentLabel: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
}

interface CartContextValue {
  items: CartItem[];
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (
    product: Product,
    options?: { color?: string; colorHex?: string; size?: string; quantity?: number; openCart?: boolean }
  ) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
  lastOrder: OrderRecord | null;
  saveOrder: (order: OrderRecord) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

const CART_STORAGE_KEY = "yf_bd_cart_v1";
const ORDER_STORAGE_KEY = "yf_bd_last_order_v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const savedCart = localStorage.getItem(CART_STORAGE_KEY);
        if (savedCart) {
          setItems(JSON.parse(savedCart));
        }
        const savedOrder = localStorage.getItem(ORDER_STORAGE_KEY);
        if (savedOrder) {
          setLastOrder(JSON.parse(savedOrder));
        }
      } catch {
        // Ignore invalid localStorage state
      } finally {
        setHydrated(true);
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items, hydrated]);

  const addItem: CartContextValue["addItem"] = (product, options) => {
    const color = options?.color ?? product.colors[0]?.name ?? "Standard";
    const colorHex =
      options?.colorHex ??
      product.colors.find((c) => c.name === color)?.hex ??
      product.colors[0]?.hex ??
      "#dc143c";
    const size = options?.size ?? product.sizes[0] ?? "Free Size";
    const quantity = Math.max(1, options?.quantity ?? 1);
    const key = `${product.id}__${color}__${size}`;

    setItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          slug: product.slug,
          title: product.title,
          categoryName: product.categoryName,
          image: product.images[0]?.url ?? "",
          price: product.price,
          originalPrice: product.originalPrice,
          color,
          colorHex,
          size,
          quantity,
        },
      ];
    });

    if (options?.openCart !== false) {
      setIsDrawerOpen(true);
    }
  };

  const updateQuantity = (key: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(key);
      return;
    }
    setItems((prev) => prev.map((i) => (i.key === key ? { ...i, quantity } : i)));
  };

  const removeItem = (key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  };

  const clearCart = () => setItems([]);

  const saveOrder = (order: OrderRecord) => {
    setLastOrder(order);
    try {
      localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order));
    } catch {
      // Ignore storage errors
    }
  };

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        itemCount,
        subtotal,
        lastOrder,
        saveOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
