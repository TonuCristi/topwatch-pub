"use server";

import dbConnect from "@/lib/db";
import CartModel from "@/lib/models/Cart";
import CartItemModel from "@/lib/models/CartItem";
import OrderModel from "@/lib/models/Order";
import { CartItem } from "@/lib/types/cart";
import { OrderDetailsForm } from "@/lib/types/reviewOrder";
import { placeOrderSchema } from "@/lib/validators/placeOrder.schema";
import { ZodError } from "zod";
import { getSession } from "../user/session";

export async function createOrder(
  cartItems: CartItem[],
  orderDetails: OrderDetailsForm,
): Promise<{
  orderNumber: string | null;
  message: string | null;
  error: string | null;
}> {
  try {
    if (!cartItems.length) {
      throw new Error("Coșul tău e gol. Hai să adăugăm ceva.");
    }

    const session = await getSession();

    await dbConnect();

    await placeOrderSchema.parseAsync(orderDetails);

    const { city, address, ...rest } = orderDetails;

    const orderItems = cartItems.map(({ id, quantity, price }) => ({
      productId: id,
      quantity,
      price,
    }));

    const totalAmount = orderItems.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0,
    );

    const orderNumber = `TW-${Date.now().toString().slice(-6)}`;

    const newOrder = await OrderModel.create({
      ...rest,
      shippingAddress: { city, address },
      items: orderItems,
      totalAmount,
      orderNumber,
      userId: session?.user.id,
    });

    if (session) {
      const userId = session.user.id;
      const foundCart = await CartModel.findOne({ userId });

      if (foundCart) {
        const cartId = foundCart._id.toString();

        await CartItemModel.deleteMany({ cartId });
      }
    }

    return {
      orderNumber: newOrder.orderNumber,
      message: "Comandă plasată cu succes!",
      error: null,
    };
  } catch (error) {
    if (error instanceof ZodError) {
      return {
        orderNumber: null,
        message: null,
        error: error.issues[0].message,
      };
    }

    if (error instanceof Error) {
      return {
        orderNumber: null,
        message: null,
        error: error.message,
      };
    }

    return {
      orderNumber: null,
      message: null,
      error: "Ceva nu a mers bine!",
    };
  }
}
