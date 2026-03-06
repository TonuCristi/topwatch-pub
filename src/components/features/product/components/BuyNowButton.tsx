"use client";

import Button from "@/components/common/Button";

import { useBuyProductNow } from "../hooks/useBuyProductNow";
import { CartProduct } from "@/lib/types/cart";

import { useBuyLocalProductNow } from "../hooks/useBuyLocalProductNow";
import { authClient } from "@/lib/auth/auth-client";

type Props = {
  product: CartProduct;
};

export default function BuyNowButton({ product }: Props) {
  const { data } = authClient.useSession();
  const isAuthenticated = !!data;

  const { isLoading, buyNow } = useBuyProductNow();
  const { buyLocalNow } = useBuyLocalProductNow();

  return (
    <Button
      size="full"
      variant="empty"
      disabled={isLoading}
      onClick={(e) => {
        e.preventDefault();
        if (isAuthenticated) {
          buyNow(product.id);
        } else {
          buyLocalNow(product);
        }
      }}
      className="bg-section-gradient rounded-4xl text-white text-center p-2.5 font-semibold"
    >
      Cumpără acum
    </Button>
  );
}
