import { use, useTransition } from "react";
import { useRouter } from "next/navigation";

import { FavoritesContext } from "@/contexts/FavoritesContext";
import { CartContext } from "@/contexts/CartContext";

import { authClient } from "@/lib/auth/auth-client";

export function useLogout() {
  const router = useRouter();
  const { setFavoritesCount } = use(FavoritesContext);
  const [isLoading, startTransition] = useTransition();
  const { setCartItemsCount } = use(CartContext);

  function logout() {
    startTransition(async () => {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            router.push("/");
          },
        },
      });
      setFavoritesCount(0);
      setCartItemsCount(0);
    });
  }

  return { isLoading, logout };
}
