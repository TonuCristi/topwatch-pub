"use server";

import dbConnect from "@/lib/db";
import FavoriteModel from "@/lib/models/Favorite";
import ProductModel from "@/lib/models/Product";
import ReviewModel from "@/lib/models/Review";
import { Product, ProductResponse } from "@/lib/types/product";
import { mapProduct } from "@/lib/utils/mapProduct";
import { getSession } from "../user/session";
import { ReviewResponse } from "@/lib/types/review";

type SearchParams = {
  perPage: number;
  gender?: "man" | "woman" | "";
};

export async function getProductsByGender(
  queryParams: SearchParams,
): Promise<{ products: Product[]; error: string | null }> {
  const { perPage, gender } = queryParams;

  try {
    const session = await getSession();

    const userId = session?.user.id;

    await dbConnect();

    const [foundFavorites, foundProducts] = await Promise.all([
      userId ? FavoriteModel.find({ userId }).lean().select("productId") : [],
      ProductModel.find({
        brand: { $in: [/^tissot$/i, /^fossil$/i, /^seiko$/i] },
        gender,
      })
        .lean<ProductResponse[]>()
        .limit(perPage),
    ]);

    const favoriteIds = new Set<string>(
      foundFavorites.map((foundFavorite) => foundFavorite.productId.toString()),
    );

    const productIds = foundProducts.map((p) => p._id);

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

    const products = foundProducts.map((product) => {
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
