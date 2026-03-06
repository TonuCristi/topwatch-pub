"use client";

import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";

import { useDeleteFromLocalCart } from "../hooks/useDeleteFromLocalCart";

type Props = {
  productId: string;
};

export default function DeleteLocalCartItemButton({ productId }: Props) {
  const { deleteFromLocalCart } = useDeleteFromLocalCart();

  return (
    <Button
      variant="empty"
      className="text-error text-xl"
      onClick={(e) => {
        e.preventDefault();
        deleteFromLocalCart(productId);
      }}
    >
      <Icon name="trash" />
    </Button>
  );
}
