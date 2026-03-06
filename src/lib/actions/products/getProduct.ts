"use server";

import { mapProduct } from "@/lib/utils/mapProduct";
import { Product, ProductResponse } from "@/lib/types/product";
import dbConnect from "@/lib/db";
import ProductModel from "@/lib/models/Product";
import FavoriteModel from "@/lib/models/Favorite";
import ReviewModel from "@/lib/models/Review";
import { getSession } from "../user/session";
import { ReviewResponse } from "@/lib/types/review";

export async function getProduct(
  slug: string,
): Promise<{ product: Product | null; error: string | null }> {
  try {
    const session = await getSession();

    const userId = session?.user.id;

    await dbConnect();

    const foundProduct = await ProductModel.findOne({
      slug: decodeURIComponent(slug),
    }).lean<ProductResponse>();

    if (!foundProduct) {
      throw new Error("Acest produs nu există!");
    }

    const productId = foundProduct._id.toString();

    const foundFavoriteItem = await FavoriteModel.findOne({
      userId,
      productId,
    })
      .lean()
      .select("-__v");

    const foundReviews = await ReviewModel.find({ productId }).lean<
      ReviewResponse[]
    >();

    const foundReviewsCount = foundReviews.length;

    const foundProductRating = Math.ceil(
      foundReviews.reduce((acc, review) => acc + review.rating, 0) /
        foundReviewsCount,
    );

    return {
      product: JSON.parse(
        JSON.stringify(
          mapProduct({
            ...foundProduct,
            isFavorite: !!foundFavoriteItem,
            reviewsCount: foundReviewsCount,
            rating: foundProductRating,
          }),
        ),
      ),
      error: null,
    };
  } catch (error) {
    return {
      product: null,
      error: error instanceof Error ? error.message : "Ceva nu a mers bine!",
    };
  }
}
