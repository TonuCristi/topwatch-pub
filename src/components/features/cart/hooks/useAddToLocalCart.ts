import { use } from "react";
import toast from "react-hot-toast";
import { sendGTMEvent } from "@next/third-parties/google";

import { CartContext } from "@/contexts/CartContext";
import { MAX_QUANTITY_PER_MODEL } from "@/lib/constants";
import { CartProduct, CartItem } from "@/lib/types/cart";

export function useAddToLocalCart() {
  const { localCartItems, setLocalCartItems, setCartItemsCount } =
    use(CartContext);

  function addToLocalCart(product: CartProduct) {
    const { id, brand, code, image, price, slug } = product;

    const foundCartItem = localCartItems.find(
      (cartItem) => cartItem.id === product.id,
    );

    if (!foundCartItem) {
      const newCartItem: CartItem = {
        id,
        brand,
        code,
        image,
        price,
        slug,
        quantity: 1,
      };

      const newCartItems = [...localCartItems, newCartItem];

      try {
        localStorage.setItem("cart", JSON.stringify(newCartItems));
      } catch (error) {
        if (error instanceof Error) {
          console.log(error.message);
        }

        return;
      }

      setLocalCartItems(newCartItems);
      setCartItemsCount((prev) => prev + 1);
      if (typeof window !== "undefined") {
        sendGTMEvent({ event: "add_to_cart" });
      }
      toast.success("Produs adăugat cu succes!");

      return;
    }

    const newQuantity = foundCartItem.quantity + 1;

    if (newQuantity > MAX_QUANTITY_PER_MODEL) {
      return toast.error(
        `Cantitatea maximă per produs este ${MAX_QUANTITY_PER_MODEL}!`,
      );
    }

    const newCartItem: CartItem = {
      ...foundCartItem,
      quantity: newQuantity,
    };

    const foundCartItemIndex = localCartItems.findIndex(
      (cartItem) => cartItem.id === product.id,
    );

    const leftSide = localCartItems.slice(0, foundCartItemIndex);
    const rightSide = localCartItems.slice(foundCartItemIndex + 1);

    const newCartItems = [...leftSide, newCartItem, ...rightSide];

    try {
      localStorage.setItem("cart", JSON.stringify(newCartItems));
    } catch (error) {
      if (error instanceof Error) {
        console.log(error.message);
      }

      return;
    }

    setLocalCartItems(newCartItems);
    toast.success("Produs adăugat cu succes!");
  }

  return { addToLocalCart };
}
