import { use, useTransition } from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { sendGTMEvent } from "@next/third-parties/google";

import { CartContext } from "@/contexts/CartContext";
import { buyProductNow } from "@/lib/actions/cart/buyProductNow";

export function useBuyProductNow() {
  const { setCartItemsCount } = use(CartContext);
  const [isLoading, startTransition] = useTransition();
  const router = useRouter();

  function buyNow(productId: string) {
    if (typeof window !== "undefined") {
      sendGTMEvent({ event: "buy_now" });
    }

    startTransition(async () => {
      try {
        const { message, error } = await buyProductNow(productId);

        if (error) {
          throw new Error(error);
        }

        setCartItemsCount(1);
        await router.push("/review-order");
        toast.success(message);
      } catch (error) {
        if (error instanceof Error) {
          toast.error(error.message);
        }
      }
    });
  }

  return { isLoading, buyNow };
}
