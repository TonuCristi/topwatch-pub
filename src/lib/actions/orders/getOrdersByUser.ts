"use server";

import dbConnect from "@/lib/db";
import OrderModel from "@/lib/models/Order";
import { OrderItem, OrderListItem, OrderResponse } from "@/lib/types/order";
import { getSession } from "../user/session";

export async function getOrdersByUser(): Promise<{
  orders: OrderListItem[];
  error: string | null;
}> {
  try {
    const session = await getSession();

    if (!session) {
      throw new Error("Neautorizat!");
    }

    const userEmail = session.user.email;
    const userId = session.user.id;

    await dbConnect();

    const foundOrders = await OrderModel.find({
      $or: [{ email: userEmail }, { userId }],
    }).lean<OrderResponse[]>();

    const mappedOrders = foundOrders.map((order) => {
      const orderItems = order.items as OrderItem[];

      return {
        id: order._id.toString(),
        totalAmount: order.totalAmount,
        status: order.status,
        orderNumber: order.orderNumber,
        totalQuantity: orderItems.reduce((acc, item) => acc + item.quantity, 0),
        createdAt: order.createdAt,
      };
    }) as OrderListItem[];

    return {
      orders: JSON.parse(JSON.stringify(mappedOrders)),
      error: null,
    };
  } catch (error) {
    return {
      orders: [],
      error: error instanceof Error ? error.message : "Ceva nu a mers bine!",
    };
  }
}
