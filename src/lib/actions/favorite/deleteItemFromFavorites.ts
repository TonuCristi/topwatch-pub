"use server";

import dbConnect from "@/lib/db";
import FavoriteModel from "@/lib/models/Favorite";
import { revalidatePath } from "next/cache";
import { getSession } from "../user/session";

export async function deleteItemFromFavorites(
  favoriteItemId: string,
): Promise<{ message: string | null; error: string | null }> {
  try {
    const session = await getSession();

    if (!session) {
      throw new Error("Neautorizat!");
    }

    const userId = session.user.id;

    await dbConnect();

    const foundFavoriteItem = await FavoriteModel.findOneAndDelete({
      _id: favoriteItemId,
      userId,
    });

    if (!foundFavoriteItem) {
      throw new Error(`Acest produs nu există în favorite!`);
    }

    revalidatePath("/favorites");

    return {
      message: "Produs șters cu succes!",
      error: null,
    };
  } catch (error) {
    return {
      message: null,
      error: error instanceof Error ? error.message : "Ceva nu a mers bine!",
    };
  }
}
