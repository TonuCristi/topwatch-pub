import { use, useEffect, useState } from "react";

import { CartContext } from "@/contexts/CartContext";
import { getCartItemsCount } from "@/lib/actions/cart/getCartItemsCount";
import { authClient } from "@/lib/auth/auth-client";

export function useCartItemsCount() {
  const { setCartItemsCount } = use(CartContext);
  const { data } = authClient.useSession();
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    async function getFavoritesCount() {
      try {
        const { cartItemsCount, error } = await getCartItemsCount();

        if (error) {
          throw new Error(error);
        }

        setCartItemsCount(cartItemsCount);
      } catch (error) {
        if (error instanceof Error) {
          console.log(error.message);
        }
      } finally {
        setIsLoading(false);
      }
    }

    if (data) {
      getFavoritesCount();
    } else {
      setIsLoading(false);
    }
  }, [setCartItemsCount, data]);

  return { isLoading };
}
