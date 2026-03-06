"use server";

import dbConnect from "@/lib/db";
import ReviewModel from "@/lib/models/Review";
import {
  ReviewRespponeWithProductDetails,
  ReviewWithProduct,
} from "@/lib/types/review";
import { getSession } from "../user/session";
import { auth } from "@/lib/auth/auth";

export async function getReviewsAdmin(
  page: number,
  perPage: number,
): Promise<{
  pagesCount: number;
  reviews: ReviewWithProduct[];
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
          reviews: ["read"],
        },
      },
    });

    if (!data.success) {
      throw new Error("Neautorizat!");
    }

    await dbConnect();

    const [foundReviewsCount, foundReviews] = await Promise.all([
      ReviewModel.countDocuments(),
      ReviewModel.find()
        .populate("productId", "_id brand code slug")
        .lean<ReviewRespponeWithProductDetails[]>()
        .sort({ createdAt: -1 })
        .skip((page - 1) * perPage)
        .limit(perPage),
    ]);

    const reviews = foundReviews.map(({ productId, userId, _id, ...rest }) => ({
      ...rest,
      productName: `${productId.brand} ${productId.code}`,
      productSlug: productId.slug,
      userId: userId ? userId.toString() : undefined,
      productId: productId._id.toString(),
      id: _id.toString(),
    }));

    return {
      pagesCount: Math.ceil(foundReviewsCount / perPage),
      reviews,
      error: null,
    };
  } catch (error) {
    return {
      pagesCount: 0,
      reviews: [],
      error: error instanceof Error ? error.message : "Ceva nu a mers bine!",
    };
  }
}
