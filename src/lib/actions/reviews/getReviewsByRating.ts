"use server";

import dbConnect from "@/lib/db";
import ReviewModel from "@/lib/models/Review";
import {
  ReviewRespponeWithProductDetails,
  ReviewWithProduct,
} from "@/lib/types/review";

export async function getReviewsByRating(
  perPage: number,
  rating: number,
): Promise<{
  reviews: ReviewWithProduct[];
  error: string | null;
}> {
  try {
    await dbConnect();

    const foundReviews = await ReviewModel.find({ rating })
      .populate("productId", "brand code slug")
      .lean<ReviewRespponeWithProductDetails[]>()
      .limit(perPage);

    const reviews = foundReviews.map(({ productId, userId, _id, ...rest }) => ({
      ...rest,
      productName: `${productId.brand} ${productId.code}`,
      productSlug: productId.slug,
      userId: userId ? userId.toString() : undefined,
      productId: productId._id.toString(),
      id: _id.toString(),
    }));

    return {
      reviews,
      error: null,
    };
  } catch (error) {
    return {
      reviews: [],
      error: error instanceof Error ? error.message : "Ceva nu a mers bine!",
    };
  }
}
