"use client";

import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";

import { useDeleteFromLocalFavorites } from "../hooks/useDeleteFromLocalFavorites";

type Props = {
  productId: string;
};

export default function DeleteLocalFavoriteItemButton({ productId }: Props) {
  const { deleteFromLocalFavorites } = useDeleteFromLocalFavorites();

  return (
    <Button
      variant="empty"
      className="text-error text-xl"
      onClick={(e) => {
        e.preventDefault();
        deleteFromLocalFavorites(productId);
      }}
    >
      <Icon name="trash" />
    </Button>
  );
}
