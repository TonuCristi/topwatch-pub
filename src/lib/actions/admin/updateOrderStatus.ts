"use server";

import dbConnect from "@/lib/db";
import { revalidatePath } from "next/cache";
import { ZodError } from "zod";
import { getSession } from "../user/session";
import { OrderResponse, OrderStatus } from "@/lib/types/order";
import OrderModel from "@/lib/models/Order";
import { auth } from "@/lib/auth/auth";

export async function updateOrderStatus(
  orderNumber: string,
  status: OrderStatus,
): Promise<{
  message: string | null;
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
          orders: ["update"],
        },
      },
    });

    if (!data.success) {
      throw new Error("Neautorizat!");
    }

    await dbConnect();

    const foundOrder = await OrderModel.findOneAndUpdate(
      {
        orderNumber,
      },
      { status },
    ).lean<OrderResponse>();

    if (!foundOrder) {
      throw new Error("Această comandă nu există!");
    }

    revalidatePath(`/order/${foundOrder.orderNumber}`);
    revalidatePath(`/admin`);

    return {
      message: "Status actualizat cu succes!",
      error: null,
    };
  } catch (error) {
    if (error instanceof ZodError) {
      return {
        message: null,
        error: error.issues[0].message,
      };
    }

    if (error instanceof Error) {
      return {
        message: null,
        error: error.message,
      };
    }

    return {
      message: null,
      error: "Ceva nu a mers bine!",
    };
  }
}
