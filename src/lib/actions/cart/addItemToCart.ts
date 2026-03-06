"use server";

import { MAX_QUANTITY_PER_MODEL } from "@/lib/constants";
import dbConnect from "@/lib/db";
import CartModel from "@/lib/models/Cart";
import CartItemModel from "@/lib/models/CartItem";
import { getSession } from "../user/session";

export async function addItemToCart(productId: string): Promise<{
  operation: "create" | "update" | null;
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

    const updatedCartItem = await CartItemModel.findOneAndUpdate(
      { cartId, productId, quantity: { $lt: MAX_QUANTITY_PER_MODEL } },
      {
        $inc: { quantity: 1 },
      },
      { new: true },
    );

    if (!updatedCartItem) {
      const existingCartItem = await CartItemModel.findOne({
        cartId,
        productId,
      });

      if (existingCartItem) {
        throw new Error(
          `Cantitatea maximă per produs este ${MAX_QUANTITY_PER_MODEL}!`,
        );
      }

      await CartItemModel.create({
        productId,
        quantity: 1,
        cartId,
      });

      return {
        operation: "create",
        message: "Produs adăugat cu succes!",
        error: null,
      };
    }

    return {
      operation: "update",
      message: "Produs adăugat cu succes!",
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
