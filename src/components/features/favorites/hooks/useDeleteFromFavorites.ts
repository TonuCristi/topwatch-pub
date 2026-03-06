import { use, useTransition } from "react";
import toast from "react-hot-toast";

import { deleteItemFromFavorites } from "@/lib/actions/favorite/deleteItemFromFavorites";
import { FavoritesContext } from "@/contexts/FavoritesContext";

export function useDeleteFromFavorites() {
  const { setFavoritesCount } = use(FavoritesContext);
  const [isLoading, startTransition] = useTransition();

  function deleteFromFavorites(favoriteItemId: string) {
    startTransition(async () => {
      try {
        const { message, error } =
          await deleteItemFromFavorites(favoriteItemId);

        if (error) {
          throw new Error(error);
        }

        setFavoritesCount((prev) => prev - 1);
        toast.success(message);
      } catch (error) {
        if (error instanceof Error) {
          toast.error(error.message);
        }
      }
    });
  }

  return { isLoading, deleteFromFavorites };
}
