"use server";

import dbConnect from "@/lib/db";
import ProductModel from "@/lib/models/Product";
import { CartItem } from "@/lib/types/cart";
import CartModel from "@/lib/models/Cart";
import CartItemModel from "@/lib/models/CartItem";
import { getSession } from "../user/session";
import { ProductResponse } from "@/lib/types/product";

export async function syncCart(cartItems: CartItem[]): Promise<{
  error: string | null;
}> {
  try {
    const session = await getSession();

    if (!session) {
      throw new Error("Neautorizat!");
    }

    if (!cartItems.length) {
      return {
        error: null,
      };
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

    const productIds = cartItems.map((item) => item.id);

    const foundProducts = await ProductModel.find({
      _id: { $in: productIds },
    }).lean<ProductResponse[]>();

    for (let i = 0; i < foundProducts.length; i++) {
      const foundCartItem = await CartItemModel.findOne({
        productId: foundProducts[i]._id.toString(),
        cartId,
      });

      if (foundCartItem) continue;

      const foundProductId = foundProducts[i]._id.toString();
      const foundLocalCartItem = cartItems.find(
        (cartItem) => cartItem.id === foundProductId,
      );
      const foundLocalCartItemQuantity = foundLocalCartItem
        ? foundLocalCartItem.quantity
        : 1;

      await CartItemModel.create({
        productId: foundProductId,
        quantity: foundLocalCartItemQuantity,
        cartId,
      });
    }

    return {
      error: null,
    };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "Ceva nu a mers bine!",
    };
  }
}
