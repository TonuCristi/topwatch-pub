import { use, useEffect, useState } from "react";

import { FavoritesContext } from "@/contexts/FavoritesContext";
import { getFavoriteItemsCount } from "@/lib/actions/favorite/getFavoriteItemsCount";
import { authClient } from "@/lib/auth/auth-client";

export function useFavoriteItemsCount() {
  const { setFavoritesCount } = use(FavoritesContext);
  const { data } = authClient.useSession();
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    async function getFavoritesCount() {
      try {
        const { favoriteItemsCount, error } = await getFavoriteItemsCount();

        if (error) {
          throw new Error(error);
        }

        setFavoritesCount(favoriteItemsCount);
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
  }, [setFavoritesCount, data]);

  return { isLoading };
}
