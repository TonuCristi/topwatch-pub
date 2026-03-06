import { use, useTransition } from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

import { createOrder } from "@/lib/actions/orders/createOrder";
import { CartItem } from "@/lib/types/cart";
import { OrderDetailsForm } from "@/lib/types/reviewOrder";
import { CartContext } from "@/contexts/CartContext";
import { authClient } from "@/lib/auth/auth-client";
import { sendGTMEvent } from "@next/third-parties/google";

export function usePlaceOrder() {
  const { setLocalCartItems, setCartItemsCount } = use(CartContext);
  const [isLoading, startTransition] = useTransition();
  const router = useRouter();
  const { data } = authClient.useSession();

  function placeOrder(cartItems: CartItem[], orderDetails: OrderDetailsForm) {
    if (!cartItems.length) {
      toast.error("Coșul tău e gol. Hai să adăugăm ceva.");
      return;
    }

    if (typeof window !== "undefined") {
      sendGTMEvent({ event: "checkout" });
    }

    startTransition(async () => {
      try {
        const { orderNumber, message, error } = await createOrder(
          cartItems,
          orderDetails,
        );

        if (error) {
          throw new Error(error);
        }

        await router.push(`/order/${orderNumber}`);

        setCartItemsCount(0);

        if (!data) {
          setLocalCartItems([]);
          localStorage.removeItem("cart");
        }

        toast.success(message);
      } catch (error) {
        if (error instanceof Error) {
          toast.error(error.message);
        }
      }
    });
  }

  return { isLoading, placeOrder };
}
