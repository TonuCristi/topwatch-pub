"use client";

import { ReactNode } from "react";
import { cva, VariantProps } from "class-variance-authority";

import Button from "@/components/common/Button";

import { cn } from "@/lib/utils/cn";
import { useAddToCart } from "../../cart/hooks/useAddToCart";
import { useAddToLocalCart } from "../../cart/hooks/useAddToLocalCart";
import { CartProduct } from "@/lib/types/cart";
import { authClient } from "@/lib/auth/auth-client";

const addToCartButton = cva([""], {
  variants: {
    variant: {
      product: "rounded-4xl hover:border-primary font-semibold",
      favorites:
        "flex items-center justify-center gap-1 *:first:stroke-3 font-semibold w-min p-2 hover:border-primary",
      card: "bg-section-gradient rounded-4xl text-center xs:text-left p-2 xs:p-1 xs:pl-5 xs:flex xs:items-center xs:justify-between xs:gap-4 border-0",
    },
  },
});

type Props = {
  size: "auto" | "full";
  product: CartProduct;
} & VariantProps<typeof addToCartButton> & {
    children: ReactNode;
  };

export default function AddItemToCartButton({
  size,
  variant,
  children,
  product,
}: Props) {
  const { data } = authClient.useSession();

  const { isLoading, addToCart } = useAddToCart();
  const { addToLocalCart } = useAddToLocalCart();

  return (
    <Button
      size={size}
      variant="secondary"
      disabled={isLoading}
      onClick={(e) => {
        e.preventDefault();
        if (data) {
          addToCart(product.id);
        } else {
          addToLocalCart(product);
        }
      }}
      className={cn(addToCartButton({ variant }))}
    >
      {children}
    </Button>
  );
}
