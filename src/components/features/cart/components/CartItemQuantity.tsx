"use client";

import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";

import { useUpdateCartItemQuantity } from "../hooks/useUpdateCartItemQuantity";

type Props = {
  productId: string;
  quantity: number;
};

export default function CartItemQuantity({ productId, quantity }: Props) {
  const {
    itemQuantity,
    isLoading,
    decrementItemQuantity,
    incrementItemQuantity,
  } = useUpdateCartItemQuantity(productId, quantity);

  return (
    <div
      className="flex items-center gap-1.5 w-min bg-zinc-200/50 rounded-full"
      onClick={(e) => e.preventDefault()}
    >
      <Button
        variant="empty"
        disabled={isLoading}
        className="*:first:stroke-3 p-2 xs:p-1"
        onClick={decrementItemQuantity}
      >
        <Icon name="minus" />
      </Button>
      <div className="font-medium w-3 shrink-0 text-center">{itemQuantity}</div>
      <Button
        variant="empty"
        disabled={isLoading}
        className="*:first:stroke-3 p-2 xs:p-1 bg-primary text-white rounded-full"
        onClick={incrementItemQuantity}
      >
        <Icon name="plus" />
      </Button>
    </div>
  );
}
