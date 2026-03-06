"use server";

import dbConnect from "@/lib/db";
import { FavoriteProduct } from "@/lib/types/favorite";
import ProductModel from "@/lib/models/Product";
import FavoriteModel from "@/lib/models/Favorite";
import { getSession } from "../user/session";
import { ProductResponse } from "@/lib/types/product";

export async function syncFavorites(
  favoriteProducts: FavoriteProduct[],
): Promise<{
  error: string | null;
}> {
  try {
    const session = await getSession();

    if (!session) {
      throw new Error("Neautorizat!");
    }

    if (!favoriteProducts.length) {
      return {
        error: null,
      };
    }

    const userId = session.user.id;

    await dbConnect();

    const productIds = favoriteProducts.map((item) => item.id);

    const foundProducts = await ProductModel.find({
      _id: { $in: productIds },
    }).lean<ProductResponse[]>();

    const foundProductIds = foundProducts.map((product) =>
      product._id.toString(),
    );

    for (let i = 0; i < foundProductIds.length; i++) {
      const foundFavorite = await FavoriteModel.findOne({
        productId: foundProductIds[i],
        userId,
      });

      if (foundFavorite) continue;

      await FavoriteModel.create({
        productId: foundProductIds[i],
        userId,
      });
    }

    return {
      error: null,
    };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "Ceva nu a mers bine!",
    };
  }
}
