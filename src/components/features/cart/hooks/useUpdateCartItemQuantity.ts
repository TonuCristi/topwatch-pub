import { use, useState, useTransition } from "react";
import toast from "react-hot-toast";

import { updateCartItem } from "@/lib/actions/cart/updateCartItem";
import { MAX_QUANTITY_PER_MODEL } from "@/lib/constants";
import { CartContext } from "@/contexts/CartContext";

export function useUpdateCartItemQuantity(
  productId: string,
  initialQuantity: number,
) {
  const { setCartItemsCount } = use(CartContext);
  const [itemQuantity, setItemQuantity] = useState<number>(initialQuantity);
  const [isLoading, startTransition] = useTransition();

  function updateCartItemQuantity(newQuantity: number) {
    startTransition(async () => {
      try {
        const { operation, message, error } = await updateCartItem(
          productId,
          newQuantity,
        );

        if (error) {
          throw new Error(error);
        }

        if (operation === "delete") {
          setCartItemsCount((prev) => prev - 1);
        }

        toast.success(message);
      } catch (error) {
        if (error instanceof Error) {
          toast.error(error.message);
        }
      }
    });
  }

  function decrementItemQuantity() {
    const newQuantity = itemQuantity - 1;

    setItemQuantity(Math.max(1, newQuantity));
    updateCartItemQuantity(newQuantity);
  }

  function incrementItemQuantity() {
    const newQuantity = itemQuantity + 1;

    setItemQuantity(Math.min(MAX_QUANTITY_PER_MODEL, newQuantity));
    updateCartItemQuantity(newQuantity);
  }

  return {
    itemQuantity,
    isLoading,
    decrementItemQuantity,
    incrementItemQuantity,
  };
}
