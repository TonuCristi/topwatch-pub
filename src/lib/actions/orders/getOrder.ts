"use server";

import dbConnect from "@/lib/db";
import OrderModel from "@/lib/models/Order";
import ProductModel from "@/lib/models/Product";
import { Order, OrderItem, OrderResponse } from "@/lib/types/order";
import { ProductResponse } from "@/lib/types/product";

export async function getOrder(orderNumber: string): Promise<{
  order: Order | null;
  error: string | null;
}> {
  try {
    await dbConnect();

    const order = await OrderModel.findOne({
      orderNumber,
    }).lean<OrderResponse>();

    if (!order) {
      throw new Error("Această comandă nu există!");
    }

    const orderItems = order.items as OrderItem[];

    const orderItemIds = orderItems.map((item) => item.productId);

    const foundProducts = await ProductModel.find({
      _id: { $in: orderItemIds },
    }).lean<ProductResponse[]>();

    const mappedOrderItems = foundProducts.map((product) => {
      const foundOrderItem = orderItems.find(
        (item) => item.productId.toString() === product._id.toString(),
      );

      return {
        id: product._id.toString(),
        brand: product.brand,
        code: product.code,
        slug: product.slug,
        image: product.images[0],
        price: product.price,
        quantity: foundOrderItem ? foundOrderItem.quantity : 1,
      };
    });

    const { _id, userId, shippingAddress, ...rest } = order;

    const mappedOrder = JSON.parse(
      JSON.stringify({
        ...rest,
        id: _id.toString(),
        userId: userId ? userId.toString() : undefined,
        city: shippingAddress.city,
        address: shippingAddress.address,
        items: mappedOrderItems,
      }),
    );

    return {
      order: mappedOrder,
      error: null,
    };
  } catch (error) {
    return {
      order: null,
      error: error instanceof Error ? error.message : "Ceva nu a mers bine!",
    };
  }
}
