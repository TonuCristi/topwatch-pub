"use server";

import { Product, ProductResponse } from "@/lib/types/product";
import dbConnect from "@/lib/db";
import ProductModel from "@/lib/models/Product";
import FavoriteModel from "@/lib/models/Favorite";
import { mapProduct } from "@/lib/utils/mapProduct";
import ReviewModel from "@/lib/models/Review";
import { getSession } from "../user/session";
import { ReviewResponse } from "@/lib/types/review";

type SearchParams = {
  perPage: number;
  search?: string;
};

export async function getSimilarProducts(
  queryParams: SearchParams,
  productId: string,
): Promise<{ products: Product[]; error: string | null }> {
  const { perPage, search } = queryParams;

  try {
    const session = await getSession();

    const userId = session?.user.id;

    await dbConnect();

    const [foundFavorites, foundSimilarProducts] = await Promise.all([
      userId ? FavoriteModel.find({ userId }).lean().select("productId") : [],
      ProductModel.find({
        brand: { $regex: search, $options: "i" },
        _id: { $ne: productId },
      })
        .select("-__v")
        .lean<ProductResponse[]>()
        .limit(perPage),
    ]);

    const favoriteIds = new Set<string>(
      foundFavorites.map((foundFavorite) => foundFavorite.productId.toString()),
    );

    const productIds = foundSimilarProducts.map((p) => p._id);

    const reviews = await ReviewModel.find({
      productId: { $in: productIds },
    }).lean<ReviewResponse[]>();

    const reviewsMap = reviews.reduce<
      Record<string, { sum: number; count: number }>
    >((acc, review) => {
      const id = review.productId.toString();

      if (!acc[id]) {
        acc[id] = { sum: 0, count: 0 };
      }

      acc[id].sum += review.rating;
      acc[id].count += 1;

      return acc;
    }, {});

    const products = foundSimilarProducts.map((product) => {
      const productId = product._id.toString();
      const reviewData = reviewsMap[productId];

      const reviewsCount = reviewData?.count ?? 0;
      const rating =
        reviewsCount === 0 ? 0 : Math.ceil(reviewData.sum / reviewsCount);

      return mapProduct({
        ...product,
        reviewsCount,
        rating,
        isFavorite: session ? favoriteIds.has(productId) : false,
      });
    });

    return {
      products: JSON.parse(JSON.stringify(products)),
      error: null,
    };
  } catch (error) {
    return {
      products: [],
      error: error instanceof Error ? error.message : "Ceva nu a mers bine!",
    };
  }
}
