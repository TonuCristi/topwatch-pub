import { use, useState } from "react";
import toast from "react-hot-toast";

import { MAX_QUANTITY_PER_MODEL } from "@/lib/constants";
import { CartContext } from "@/contexts/CartContext";
import { CartItem } from "@/lib/types/cart";

export function useUpdateLocalCartItemQuantity(
  productId: string,
  initialQuantity: number,
) {
  const { localCartItems, setLocalCartItems, setCartItemsCount } =
    use(CartContext);
  const [itemQuantity, setItemQuantity] = useState<number>(initialQuantity);

  async function decrementItemQuantity() {
    const foundCartItem = localCartItems.find(
      (cartItem) => cartItem.id === productId,
    );

    if (!foundCartItem) return;

    const newQuantity = itemQuantity - 1;

    if (newQuantity < 1) {
      const filteredCartItems = localCartItems.filter(
        (cartItem) => cartItem.id !== productId,
      );

      try {
        localStorage.setItem("cart", JSON.stringify(filteredCartItems));
      } catch (error) {
        if (error instanceof Error) {
          console.log(error.message);
        }
        return;
      }

      setLocalCartItems(filteredCartItems);
      setCartItemsCount((prev) => prev - 1);
      toast.success("Produs șters cu succes!");

      return;
    }

    const newCartItem: CartItem = {
      ...foundCartItem,
      quantity: newQuantity,
    };

    const foundCartItemIndex = localCartItems.findIndex(
      (cartItem) => cartItem.id === productId,
    );

    const leftSide = localCartItems.slice(0, foundCartItemIndex);
    const rightSide = localCartItems.slice(foundCartItemIndex + 1);

    const newCartItems = [...leftSide, newCartItem, ...rightSide];

    try {
      localStorage.setItem("cart", JSON.stringify(newCartItems));
    } catch (error) {
      if (error instanceof Error) {
        console.log(error.message);
      }

      return;
    }

    setLocalCartItems(newCartItems);
    setItemQuantity(Math.max(1, newQuantity));
    toast.success("Cantitate actualizată cu succes!");
  }

  function incrementItemQuantity() {
    const foundCartItem = localCartItems.find(
      (cartItem) => cartItem.id === productId,
    );

    if (!foundCartItem) return;

    const newQuantity = itemQuantity + 1;

    if (newQuantity > MAX_QUANTITY_PER_MODEL) {
      return toast.error(
        `Cantitatea maximă per produs este ${MAX_QUANTITY_PER_MODEL}!`,
      );
    }

    const newCartItem: CartItem = {
      ...foundCartItem,
      quantity: newQuantity,
    };

    const foundCartItemIndex = localCartItems.findIndex(
      (cartItem) => cartItem.id === productId,
    );

    const leftSide = localCartItems.slice(0, foundCartItemIndex);
    const rightSide = localCartItems.slice(foundCartItemIndex + 1);

    const newCartItems = [...leftSide, newCartItem, ...rightSide];

    try {
      localStorage.setItem("cart", JSON.stringify(newCartItems));
    } catch (error) {
      if (error instanceof Error) {
        console.log(error.message);
      }

      return;
    }

    setItemQuantity(Math.min(MAX_QUANTITY_PER_MODEL, newQuantity));
    setLocalCartItems(newCartItems);
    toast.success("Cantitate actualizată cu succes!");
  }

  return {
    itemQuantity,
    decrementItemQuantity,
    incrementItemQuantity,
  };
}
