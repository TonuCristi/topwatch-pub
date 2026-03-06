"use server";

import dbConnect from "@/lib/db";
import OrderModel from "@/lib/models/Order";
import {
  OrderItem,
  OrderListItem,
  OrderResponse,
  OrderStatus,
} from "@/lib/types/order";
import { getSession } from "../user/session";
import { auth } from "@/lib/auth/auth";

export async function getOrdersAdmin(
  page: number,
  perPage: number,
  status: OrderStatus,
): Promise<{
  pagesCount: number;
  orders: OrderListItem[];
  error: string | null;
}> {
  try {
    const session = await getSession();

    if (!session) {
      throw new Error("Neautorizat!");
    }

    const data = await auth.api.userHasPermission({
      body: {
        userId: session.user.id,
        permission: {
          orders: ["read"],
        },
      },
    });

    if (!data.success) {
      throw new Error("Neautorizat!");
    }

    await dbConnect();

    const [foundOrdersCount, foundOrders] = await Promise.all([
      OrderModel.countDocuments({ status }),
      OrderModel.find({ status })
        .lean<OrderResponse[]>()
        .sort({ createdAt: -1 })
        .skip((page - 1) * perPage)
        .limit(perPage),
    ]);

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
      pagesCount: Math.ceil(foundOrdersCount / perPage),
      orders: JSON.parse(JSON.stringify(mappedOrders)),
      error: null,
    };
  } catch (error) {
    return {
      pagesCount: 0,
      orders: [],
      error: error instanceof Error ? error.message : "Ceva nu a mers bine!",
    };
  }
}
