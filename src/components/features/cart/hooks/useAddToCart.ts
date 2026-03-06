"use client";

import { use, useTransition } from "react";
import toast from "react-hot-toast";

import { addItemToCart } from "@/lib/actions/cart/addItemToCart";
import { CartContext } from "@/contexts/CartContext";
import { sendGTMEvent } from "@next/third-parties/google";

export function useAddToCart() {
  const { setCartItemsCount } = use(CartContext);
  const [isLoading, startTransition] = useTransition();

  function addToCart(productId: string) {
    if (typeof window !== "undefined") {
      sendGTMEvent({ event: "add_to_cart" });
    }

    startTransition(async () => {
      try {
        const { operation, message, error } = await addItemToCart(productId);

        if (error) {
          throw new Error(error);
        }

        if (operation === "create") {
          setCartItemsCount((prev) => prev + 1);
        }

        toast.success(message);
      } catch (error) {
        if (error instanceof Error) {
          toast.error(error.message);
        }
      }
    });
  }

  return { isLoading, addToCart };
}
