"use client";

import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useState,
} from "react";

import { CartItem } from "@/lib/types/cart";

type CartContext = {
  total: number;
  subtotal: number;
  localCartItems: CartItem[];
  cartItemsCount: number;
  setLocalCartItems: Dispatch<SetStateAction<CartItem[]>>;
  setCartItemsCount: Dispatch<SetStateAction<number>>;
};

export const CartContext = createContext<CartContext>({
  total: 0,
  subtotal: 0,
  localCartItems: [],
  cartItemsCount: 0,
  setLocalCartItems: () => undefined,
  setCartItemsCount: () => undefined,
});

type Props = {
  children: ReactNode;
};

export default function CartProvider({ children }: Props) {
  const getInitialCartItems = () => {
    try {
      const stored = localStorage.getItem("cart");
      return stored ? (JSON.parse(stored) as CartItem[]) : [];
    } catch {
      return [];
    }
  };

  const initialCartItems = getInitialCartItems();

  const [localCartItems, setLocalCartItems] = useState<CartItem[]>(
    () => initialCartItems,
  );
  const [cartItemsCount, setCartItemsCount] = useState<number>(
    () => initialCartItems.length,
  );

  const total = localCartItems.reduce(
    (acc, cartItem) => acc + cartItem.quantity * cartItem.price,
    0,
  );

  const subtotal = localCartItems.reduce(
    (acc, cartItem) => acc + cartItem.quantity * cartItem.price,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        total,
        subtotal,
        localCartItems,
        cartItemsCount,
        setLocalCartItems,
        setCartItemsCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
