import { use } from "react";
import toast from "react-hot-toast";
import { sendGTMEvent } from "@next/third-parties/google";
import { useRouter } from "next/navigation";

import { CartContext } from "@/contexts/CartContext";
import { CartProduct } from "@/lib/types/cart";

export function useBuyLocalProductNow() {
  const { setLocalCartItems, setCartItemsCount } = use(CartContext);
  const router = useRouter();

  function buyLocalNow(product: CartProduct) {
    const cart = [{ ...product, quantity: 1 }];

    try {
      localStorage.setItem("cart", JSON.stringify([product]));
    } catch (error) {
      if (error instanceof Error) {
        console.log(error.message);
      }

      return;
    }

    setLocalCartItems(cart);
    setCartItemsCount(1);
    if (typeof window !== "undefined") {
      sendGTMEvent({ event: "buy_now" });
    }
    router.push("/review-order");
    toast.success("Procesăm comanda...");
  }

  return { buyLocalNow };
}
