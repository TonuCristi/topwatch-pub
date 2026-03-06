import { use, useEffect, useState } from "react";

import { syncCart } from "@/lib/actions/cart/syncCart";
import { CartContext } from "@/contexts/CartContext";

export function useSyncCart() {
  const { localCartItems, setLocalCartItems } = use(CartContext);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!localStorage.getItem("cart")) {
      setIsLoading(false);
      return;
    }

    async function handleSyncCart() {
      try {
        const { error } = await syncCart(localCartItems);

        if (error) {
          throw new Error(error);
        }

        localStorage.removeItem("cart");
        setLocalCartItems([]);
      } catch (error) {
        if (error instanceof Error) {
          console.log(error.message);
        }
      } finally {
        setIsLoading(false);
      }
    }

    handleSyncCart();
  }, [setLocalCartItems]);

  return { isLoading };
}
