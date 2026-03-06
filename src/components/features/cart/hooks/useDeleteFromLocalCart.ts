import { use } from "react";
import toast from "react-hot-toast";

import { CartContext } from "@/contexts/CartContext";

export function useDeleteFromLocalCart() {
  const { localCartItems, setLocalCartItems, setCartItemsCount } =
    use(CartContext);

  function deleteFromLocalCart(productId: string) {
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
  }

  return { deleteFromLocalCart };
}
