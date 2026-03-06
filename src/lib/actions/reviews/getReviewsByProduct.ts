"use server";

import { REVIEWS_PER_PAGE } from "@/lib/constants";
import dbConnect from "@/lib/db";
import ProductModel from "@/lib/models/Product";
import ReviewModel from "@/lib/models/Review";
import { Review, ReviewResponse } from "@/lib/types/review";
import { mapReview } from "@/lib/utils/mapReview";

export async function getReviewsByProduct(
  productId: string,
  page: number,
): Promise<{
  reviews: Review[];
  pagesCount: number;
  page: number;
  error: string | null;
}> {
  try {
    await dbConnect();

    const foundProduct = await ProductModel.findById(productId);

    if (!foundProduct) {
      throw new Error("Acest produs nu există!");
    }

    const totalReviews = await ReviewModel.countDocuments({ productId });

    const pagesCount = Math.ceil(totalReviews / REVIEWS_PER_PAGE);

    const currentPage = page >= pagesCount ? Math.max(pagesCount - 1, 0) : page;

    const foundReviews = await ReviewModel.find({ productId })
      .sort({ createdAt: -1 })
      .lean<ReviewResponse[]>()
      .skip(currentPage * REVIEWS_PER_PAGE)
      .limit(REVIEWS_PER_PAGE);

    return {
      reviews: foundReviews.map(mapReview),
      pagesCount: pagesCount,
      page: currentPage,
      error: null,
    };
  } catch (error) {
    return {
      reviews: [],
      pagesCount: 0,
      page: 0,
      error: error instanceof Error ? error.message : "Ceva nu a mers bine!",
    };
  }
}
