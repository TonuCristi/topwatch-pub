"use server";

import dbConnect from "@/lib/db";
import CartModel from "@/lib/models/Cart";
import CartItemModel from "@/lib/models/CartItem";
import { revalidatePath } from "next/cache";
import { getSession } from "../user/session";

export async function deleteItemFromCart(
  productId: string,
): Promise<{ message: string | null; error: string | null }> {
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

    const foundCartItem = await CartItemModel.findOneAndDelete({
      cartId,
      productId,
    });

    if (!foundCartItem) {
      throw new Error(`Acest produs nu există în coș!`);
    }

    revalidatePath("/cart");

    return {
      message: "Produs șters cu succes!",
      error: null,
    };
  } catch (error) {
    return {
      message: null,
      error: error instanceof Error ? error.message : "Ceva nu a mers bine!",
    };
  }
}
