"use server";

import dbConnect from "@/lib/db";
import FavoriteModel from "@/lib/models/Favorite";
import { revalidatePath } from "next/cache";
import { getSession } from "../user/session";

export async function toggleFavorite(productId: string): Promise<{
  operation: "add" | "remove" | null;
  message: string | null;
  error: string | null;
}> {
  try {
    const session = await getSession();

    if (!session) {
      throw new Error("Neautorizat!");
    }

    const userId = session.user.id;

    await dbConnect();

    const foundFavoriteItem = await FavoriteModel.findOne({
      productId,
      userId,
    });

    if (foundFavoriteItem) {
      await FavoriteModel.findOneAndDelete({
        productId,
        userId,
      });

      revalidatePath("/products");
      revalidatePath("/");

      return {
        operation: "remove",
        message: "Produs șters cu succes!",
        error: null,
      };
    }

    await FavoriteModel.create({
      productId,
      userId,
    });

    revalidatePath("/products");
    revalidatePath("/");

    return {
      operation: "add",
      message: "Produs adăugat cu succes!",
      error: null,
    };
  } catch (error) {
    return {
      operation: null,
      message: null,
      error: error instanceof Error ? error.message : "Ceva nu a mers bine!",
    };
  }
}
