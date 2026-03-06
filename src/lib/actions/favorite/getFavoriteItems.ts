"use server";

import dbConnect from "@/lib/db";
import { FavoriteDocument, FavoriteItem } from "@/lib/types/favorite";
import { mapFavoriteProduct } from "@/lib/utils/mapFavoriteProduct";
import FavoriteModel from "@/lib/models/Favorite";
import ProductModel from "@/lib/models/Product";
import { getSession } from "../user/session";
import { ProductResponse } from "@/lib/types/product";

export async function getFavoriteItems(): Promise<{
  favoriteItems: FavoriteItem[];
  error: string | null;
}> {
  try {
    const session = await getSession();

    if (!session) {
      throw new Error("Neautorizat!");
    }

    const userId = session.user.id;

    await dbConnect();

    const foundFavoriteItems = await FavoriteModel.find({ userId })
      .lean<FavoriteDocument[]>()
      .select("-__v");

    if (!foundFavoriteItems.length) {
      return {
        favoriteItems: [],
        error: null,
      };
    }

    const productIds = foundFavoriteItems.map((item) => item.productId);

    const foundProducts = await ProductModel.find({
      _id: { $in: productIds },
    })
      .select("brand code slug images price")
      .lean<ProductResponse[]>();

    const productsMap = new Map(
      foundProducts.map((product) => [product._id.toString(), product]),
    );

    const mappedFavoriteItems = foundFavoriteItems
      .map((favoriteItem) => {
        const product = productsMap.get(favoriteItem.productId.toString());

        if (!product) return null;

        return {
          ...mapFavoriteProduct(product),
          favoriteItemId: favoriteItem._id.toString(),
        };
      })
      .filter(Boolean) as FavoriteItem[];

    return {
      favoriteItems: mappedFavoriteItems,
      error: null,
    };
  } catch (error) {
    return {
      favoriteItems: [],
      error: error instanceof Error ? error.message : "Ceva nu a mers bine!",
    };
  }
}
