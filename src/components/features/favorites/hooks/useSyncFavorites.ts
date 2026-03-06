import { use, useEffect, useState } from "react";

import { FavoritesContext } from "@/contexts/FavoritesContext";
import { syncFavorites } from "@/lib/actions/favorite/syncFavorites";

export function useSyncFavorites() {
  const { localFavorites, setLocalFavorites } = use(FavoritesContext);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!localStorage.getItem("favorites")) {
      setIsLoading(false);
      return;
    }

    async function handleSyncFavorites() {
      try {
        const { error } = await syncFavorites(localFavorites);

        if (error) {
          throw new Error(error);
        }

        localStorage.removeItem("favorites");
        setLocalFavorites([]);
      } catch (error) {
        if (error instanceof Error) {
          console.log(error.message);
        }
      } finally {
        setIsLoading(false);
      }
    }

    handleSyncFavorites();
  }, [setLocalFavorites]);

  return { isLoading };
}
