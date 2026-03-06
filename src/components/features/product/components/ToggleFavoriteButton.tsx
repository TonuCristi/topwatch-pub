import { use, useState, useTransition } from "react";
import toast from "react-hot-toast";
import { cva, VariantProps } from "class-variance-authority";

import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";

import { cn } from "@/lib/utils/cn";
import { toggleFavorite } from "@/lib/actions/favorite/toggleFavorite";
import { FavoritesContext } from "@/contexts/FavoritesContext";
import { Product } from "@/lib/types/product";
import { FavoriteProduct } from "@/lib/types/favorite";
import { authClient } from "@/lib/auth/auth-client";

const toggleFavoriteButton = cva([""], {
  variants: {
    variant: {
      product: "text-2xl xl:top-10 xl:right-10 bg-white rounded-full p-2",
      card: "text-lg bg-white p-2 rounded-full",
    },
  },
});

type Props = {
  product: Product;
} & VariantProps<typeof toggleFavoriteButton>;

export default function ToggleFavoriteButton({ product, variant }: Props) {
  const { id, brand, code, images, price, slug } = product;

  const { data } = authClient.useSession();
  const isAuthenticated = !!data;

  const { localFavorites, setLocalFavorites, setFavoritesCount } =
    use(FavoritesContext);

  const currentFavoriteStatus = isAuthenticated
    ? product.isFavorite
    : localFavorites.some((favorite) => favorite.id === id);

  const [isFavorite, setIsFavorite] = useState<boolean>(currentFavoriteStatus);
  const [isLoading, startTransition] = useTransition();

  async function handleToggleFavorite() {
    setIsFavorite((prev) => !prev);
    setFavoritesCount((prev) => (isFavorite ? prev - 1 : prev + 1));

    startTransition(async () => {
      try {
        const { error } = await toggleFavorite(id);

        if (error) throw new Error(error);
      } catch (error) {
        setIsFavorite(currentFavoriteStatus);
        setFavoritesCount((prev) => (isFavorite ? prev + 1 : prev - 1));

        if (error instanceof Error) {
          toast.error(error.message);
        }
      }
    });
  }

  function handleToggleLocalFavorite() {
    const isNewFavorite = localFavorites.some((favorite) => favorite.id === id);

    const newFavorite = {
      id,
      brand,
      code,
      image: images[0],
      price,
      slug,
    } as FavoriteProduct;

    const filterFavorite = (favorites: FavoriteProduct[]) =>
      favorites.filter((favorite) => favorite.id !== id);

    const favorites = isNewFavorite
      ? filterFavorite(localFavorites)
      : [...localFavorites, newFavorite];

    try {
      localStorage.setItem("favorites", JSON.stringify(favorites));
    } catch (error) {
      if (error instanceof Error) {
        console.log(error.message);
      }
      return;
    }

    setLocalFavorites(favorites);

    setIsFavorite(!isNewFavorite);
    setFavoritesCount((prev) => (isNewFavorite ? prev - 1 : prev + 1));
  }

  return (
    <Button
      size="auto"
      variant="empty"
      aria-label="Add to favorites"
      disabled={isLoading}
      onClick={(e) => {
        e.preventDefault();
        if (isAuthenticated) {
          handleToggleFavorite();
        } else {
          handleToggleLocalFavorite();
        }
      }}
      className={cn(toggleFavoriteButton({ variant }))}
    >
      <span className={cn(isFavorite && "text-red-500")}>
        <Icon name={isFavorite ? "filledHeart" : "heart"} />
      </span>
    </Button>
  );
}
