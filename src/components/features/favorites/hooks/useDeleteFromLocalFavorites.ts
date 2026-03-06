import { use } from "react";

import { FavoritesContext } from "@/contexts/FavoritesContext";

export function useDeleteFromLocalFavorites() {
  const { localFavorites, setLocalFavorites, setFavoritesCount } =
    use(FavoritesContext);

  function deleteFromLocalFavorites(productId: string) {
    const filteredFavorites = localFavorites.filter(
      (favorite) => favorite.id !== productId,
    );

    try {
      localStorage.setItem("favorites", JSON.stringify(filteredFavorites));
    } catch (error) {
      if (error instanceof Error) {
        console.log(error.message);
      }
      return;
    }

    setLocalFavorites(filteredFavorites);
    setFavoritesCount((prev) => prev - 1);
  }

  return { deleteFromLocalFavorites };
}
