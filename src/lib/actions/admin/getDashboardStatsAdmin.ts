"use server";

import dbConnect from "@/lib/db";
import OrderModel from "@/lib/models/Order";
import ProductModel from "@/lib/models/Product";
import { getSession } from "../user/session";
import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import ReviewModel from "@/lib/models/Review";
import { MonthSales } from "@/components/features/admin/components/dashboard/Chart";

export async function getDashboardStatsAdmin(): Promise<{
  sales: number;
  currentMonthSales: number;
  monthlySales: MonthSales[];
  ordersCount: number;
  productsCount: number;
  reviewsCount: number;
  usersCount: number;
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
          dashboard: ["read"],
        },
      },
    });

    if (!data.success) {
      throw new Error("Neautorizat!");
    }

    await dbConnect();

    const [
      foundOrders,
      foundOrdersCount,
      foundProductsCount,
      foundReviewsCount,
    ] = await Promise.all([
      OrderModel.find({ status: "delivered" }).select("items createdAt").lean(),
      OrderModel.countDocuments({ status: "delivered" }),
      ProductModel.countDocuments(),
      ReviewModel.countDocuments(),
    ]);

    const sales = foundOrders
      .flatMap((order) => order.items)
      .reduce((acc, item) => acc + item.quantity * item.price, 0);

    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const currentMonthSales = foundOrders
      .filter(
        (order) =>
          order.createdAt &&
          order.createdAt.getFullYear() === currentYear &&
          order.createdAt.getMonth() === currentMonth,
      )
      .flatMap((order) => order.items)
      .reduce((acc, item) => acc + item.quantity * item.price, 0);

    const monthNames = [
      "Ianuarie",
      "Februarie",
      "Martie",
      "Aprilie",
      "Mai",
      "Iunie",
      "Iulie",
      "August",
      "Septembrie",
      "Octombrie",
      "Noiembrie",
      "Decembrie",
    ];

    const monthlySales = monthNames.map((month, index) => {
      const monthSales = foundOrders
        .filter(
          (order) =>
            order.createdAt &&
            order.createdAt.getFullYear() === currentYear &&
            order.createdAt.getMonth() === index,
        )
        .flatMap((order) => order.items)
        .reduce((acc, item) => acc + item.quantity * item.price, 0) as number;

      return { month, sales: monthSales };
    });

    const users = await auth.api.listUsers({
      query: {},
      headers: await headers(),
    });

    return {
      sales,
      currentMonthSales,
      monthlySales,
      ordersCount: foundOrdersCount,
      productsCount: foundProductsCount,
      reviewsCount: foundReviewsCount,
      usersCount: users.total,
      error: null,
    };
  } catch (error) {
    return {
      sales: 0,
      currentMonthSales: 0,
      monthlySales: [],
      ordersCount: 0,
      productsCount: 0,
      reviewsCount: 0,
      usersCount: 0,
      error: error instanceof Error ? error.message : "Ceva nu a mers bine!",
    };
  }
}
