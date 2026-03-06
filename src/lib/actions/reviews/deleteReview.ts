"use server";

import dbConnect from "@/lib/db";
import ReviewModel from "@/lib/models/Review";
import { getSession } from "../user/session";
import { revalidatePath } from "next/cache";
import ProductModel from "@/lib/models/Product";

export async function deleteReview(reviewId: string): Promise<{
  reviewId: string | null;
  message: string | null;
  error: string | null;
}> {
  try {
    const session = await getSession();

    if (!session) {
      throw new Error("Neautorizat!");
    }

    await dbConnect();

    const foundReview = await ReviewModel.findById(reviewId);

    if (!foundReview) {
      throw new Error("Această recenzie nu există!");
    }

    const foundProduct = await ProductModel.findById(
      foundReview.productId.toString(),
    );

    if (!foundProduct) {
      throw new Error("Acest produs nu există!");
    }

    if (
      session.user.role === "admin" ||
      session.user.role === "editor" ||
      (!!foundReview.userId &&
        foundReview.userId.toString() === session.user.id)
    ) {
      const deletedReview = await ReviewModel.findByIdAndDelete(reviewId);

      revalidatePath(`/products/${foundProduct.slug}`);
      revalidatePath(`/admin/reviews`);

      return {
        reviewId: deletedReview._id.toString(),
        message: "Recenzie eliminată cu succes!",
        error: null,
      };
    } else {
      throw new Error("Neautorizat!");
    }
  } catch (error) {
    return {
      reviewId: null,
      message: null,
      error: error instanceof Error ? error.message : "Ceva nu a mers bine!",
    };
  }
}
