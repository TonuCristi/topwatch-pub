"use client";

import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";

import { useDeleteFromCart } from "../hooks/useDeleteFromCart";

type Props = {
  productId: string;
};

export default function DeleteCartItemButton({ productId }: Props) {
  const { deleteFromCart, isLoading } = useDeleteFromCart();

  return (
    <Button
      variant="empty"
      disabled={isLoading}
      className="text-error text-xl"
      onClick={(e) => {
        e.preventDefault();
        deleteFromCart(productId);
      }}
    >
      <Icon name="trash" />
    </Button>
  );
}
