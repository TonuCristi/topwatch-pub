"use server";

import dbConnect from "@/lib/db";
import FavoriteModel from "@/lib/models/Favorite";
import { getSession } from "../user/session";

export async function getFavoriteItemsCount(): Promise<{
  favoriteItemsCount: number;
  error: string | null;
}> {
  try {
    const session = await getSession();

    if (!session) {
      throw new Error("Neautorizat!");
    }

    const userId = session.user.id;

    await dbConnect();

    const foundFavoriteItemsCount = await FavoriteModel.countDocuments({
      userId,
    });

    return {
      favoriteItemsCount: foundFavoriteItemsCount,
      error: null,
    };
  } catch (error) {
    return {
      favoriteItemsCount: 0,
      error: error instanceof Error ? error.message : "Ceva nu a mers bine!",
    };
  }
}
