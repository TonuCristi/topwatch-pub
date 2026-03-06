import { use, useTransition } from "react";
import toast from "react-hot-toast";

import { deleteItemFromCart } from "@/lib/actions/cart/deleteItemFromCart";
import { CartContext } from "@/contexts/CartContext";

export function useDeleteFromCart() {
  const { setCartItemsCount } = use(CartContext);
  const [isLoading, startTransition] = useTransition();

  function deleteFromCart(productId: string) {
    startTransition(async () => {
      try {
        const { message, error } = await deleteItemFromCart(productId);
        if (error) {
          throw new Error(error);
        }

        setCartItemsCount((prev) => prev - 1);
        toast.success(message);
      } catch (error) {
        if (error instanceof Error) {
          toast.error(error.message);
        }
      }
    });
  }

  return { isLoading, deleteFromCart };
}
