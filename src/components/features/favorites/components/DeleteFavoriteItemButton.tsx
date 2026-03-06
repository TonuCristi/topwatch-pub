"use client";

import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";

import { useDeleteFromFavorites } from "../hooks/useDeleteFromFavorites";

type Props = {
  favoriteItemId: string;
};

export default function DeleteFavoriteItemButton({ favoriteItemId }: Props) {
  const { deleteFromFavorites, isLoading } = useDeleteFromFavorites();

  return (
    <Button
      variant="empty"
      disabled={isLoading}
      className="text-error text-xl"
      onClick={(e) => {
        e.preventDefault();
        deleteFromFavorites(favoriteItemId);
      }}
    >
      <Icon name="trash" />
    </Button>
  );
}
