"use server";

import dbConnect from "@/lib/db";
import CartModel from "@/lib/models/Cart";
import CartItemModel from "@/lib/models/CartItem";
import { getSession } from "../user/session";

export async function buyProductNow(productId: string): Promise<{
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

    const cart = await CartModel.findOne({ userId });

    if (!cart) {
      await CartModel.create({
        userId,
        discountCode: "",
        discountAmount: 0,
      });
    }

    const foundCart = await CartModel.findOne({ userId });

    const cartId = foundCart._id.toString();

    if (cart) {
      await CartItemModel.deleteMany({ cartId });
    }

    await CartItemModel.create({
      productId,
      quantity: 1,
      cartId,
    });

    return {
      message: "Procesăm comanda...",
      error: null,
    };
  } catch (error) {
    return {
      message: null,
      error: error instanceof Error ? error.message : "Ceva nu a mers bine!",
    };
  }
}
