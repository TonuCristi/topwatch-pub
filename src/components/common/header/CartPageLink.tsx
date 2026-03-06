"use client";

import { use } from "react";

import CustomLink from "@/components/common/CustomLink";
import Icon from "@/components/common/Icon";

import { CartContext } from "@/contexts/CartContext";
import { cn } from "@/lib/utils/cn";
import { MAX_COUNT_CART } from "@/lib/constants";

export default function CartPageLink() {
  const { cartItemsCount } = use(CartContext);

  return (
    <CustomLink
      variant="empty"
      aria-label="View cart"
      href="/cart"
      className="text-xl flex items-center justify-center relative *:stroke-2"
    >
      <Icon name="cart" />
      {cartItemsCount > 0 && (
        <span
          className={cn(
            "absolute bottom-3/5 left-3/5 text-xs bg-red-500 text-white rounded-full w-3.5 h-3.5 flex items-center justify-center",
            cartItemsCount > MAX_COUNT_CART && "w-min px-0.5",
          )}
        >
          {cartItemsCount > MAX_COUNT_CART ? "9+" : cartItemsCount}
        </span>
      )}
    </CustomLink>
  );
}
