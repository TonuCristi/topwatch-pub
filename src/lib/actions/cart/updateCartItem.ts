"use server";

import { MAX_QUANTITY_PER_MODEL } from "@/lib/constants";
import dbConnect from "@/lib/db";
import CartModel from "@/lib/models/Cart";
import CartItemModel from "@/lib/models/CartItem";
import { revalidatePath } from "next/cache";
import { getSession } from "../user/session";

export async function updateCartItem(
  productId: string,
  quantity: number,
): Promise<{
  operation: "delete" | "update" | null;
  message: string | null;
  error: string | null;
}> {
  try {
    const session = await getSession();

    if (!session) {
      throw new Error("Neautorizat!");
    }

    const userId = session.user.id;

    await dbConnect();

    const foundCart = await CartModel.findOne({ userId });

    if (!foundCart) {
      throw new Error("Coșul nu a fost găsit!");
    }

    const cartId = foundCart._id.toString();

    const foundCartItem = await CartItemModel.findOne({
      productId,
      cartId,
    });

    if (!foundCartItem) {
      throw new Error(`Acest produs nu există în cart!`);
    }

    if (quantity > MAX_QUANTITY_PER_MODEL) {
      throw new Error(
        `Cantitatea maximă per produs este ${MAX_QUANTITY_PER_MODEL}!`,
      );
    }

    if (quantity < 1) {
      await CartItemModel.findByIdAndDelete(foundCartItem.id);

      revalidatePath("/cart");

      return {
        operation: "delete",
        message: "Produs șters cu succes!",
        error: null,
      };
    }

    await CartItemModel.findByIdAndUpdate(foundCartItem.id, { quantity });

    revalidatePath("/cart");

    return {
      operation: "update",
      message: "Cantitate actualizată cu succes!",
      error: null,
    };
  } catch (error) {
    return {
      operation: null,
      message: null,
      error: error instanceof Error ? error.message : "Ceva nu a mers bine!",
    };
  }
}
