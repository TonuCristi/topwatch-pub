"use server";

import dbConnect from "@/lib/db";
import CartModel from "@/lib/models/Cart";
import CartItemModel from "@/lib/models/CartItem";
import { getSession } from "../user/session";

export async function getCartItemsCount(): Promise<{
  cartItemsCount: number;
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

    const foundCartItemsCount = await CartItemModel.countDocuments({
      cartId,
    });

    return {
      cartItemsCount: foundCartItemsCount,
      error: null,
    };
  } catch (error) {
    return {
      cartItemsCount: 0,
      error: error instanceof Error ? error.message : "Ceva nu a mers bine!",
    };
  }
}
