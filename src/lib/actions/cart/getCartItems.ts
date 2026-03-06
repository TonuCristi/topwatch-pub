"use server";

import dbConnect from "@/lib/db";
import CartModel from "@/lib/models/Cart";
import ProductModel from "@/lib/models/Product";
import { mapCartProduct } from "@/lib/utils/mapCartProduct";
import CartItemModel from "@/lib/models/CartItem";
import { CartItem } from "@/lib/types/cart";
import { getSession } from "../user/session";
import { ProductResponse } from "@/lib/types/product";

export async function getCartItems(): Promise<{
  cartItems: CartItem[];
  subtotal: number;
  total: number;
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
      return {
        cartItems: [],
        subtotal: 0,
        total: 0,
        error: null,
      };
    }

    const cartId = foundCart._id.toString();

    const foundCartItems = await CartItemModel.find({ cartId })
      .lean()
      .select("-__v");

    if (!foundCartItems.length) {
      return {
        cartItems: [],
        subtotal: 0,
        total: 0,
        error: null,
      };
    }

    const productIds = foundCartItems.map((item) => item.productId);

    const foundProducts = await ProductModel.find({
      _id: { $in: productIds },
    })
      .select("brand code slug images price")
      .lean<ProductResponse[]>();

    const productsMap = new Map(
      foundProducts.map((product) => [product._id.toString(), product]),
    );

    const mappedCartItems = foundCartItems
      .map((cartItem) => {
        const product = productsMap.get(cartItem.productId.toString());

        if (!product) return null;

        return {
          ...mapCartProduct(product),
          quantity: cartItem.quantity,
        };
      })
      .filter(Boolean) as CartItem[];

    const subtotal = mappedCartItems.reduce(
      (acc, item) => acc + item.quantity * item.price,
      0,
    );

    return {
      cartItems: mappedCartItems,
      subtotal: subtotal,
      total: subtotal,
      error: null,
    };
  } catch (error) {
    return {
      cartItems: [],
      subtotal: 0,
      total: 0,
      error: error instanceof Error ? error.message : "Ceva nu a mers bine!",
    };
  }
}
