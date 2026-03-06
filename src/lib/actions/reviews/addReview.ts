"use server";

import dbConnect from "@/lib/db";
import ProductModel from "@/lib/models/Product";
import ReviewModel from "@/lib/models/Review";
import { ReviewInput, Review } from "@/lib/types/review";
import { mapReview } from "@/lib/utils/mapReview";
import { revalidatePath } from "next/cache";
import { ZodError } from "zod";
import { getSession } from "../user/session";
import { reviewSchema } from "@/lib/validators/review.schema";

export async function addReview(
  newReview: ReviewInput,
  productId: string,
): Promise<{
  review: Review | null;
  message: string | null;
  error: string | null;
}> {
  try {
    const session = await getSession();

    const userId = session ? session.user.id : null;

    await dbConnect();

    const foundProduct = await ProductModel.findById(productId);

    const { fullName, content, rating } = newReview;

    if (!foundProduct) {
      throw new Error("Acest produs nu există!");
    }

    await reviewSchema.parseAsync(newReview);

    if (!(rating >= 1 && rating <= 5)) {
      throw new Error("Ratingul trebuie să fie între 1 și 5!");
    }

    const createdReview = await ReviewModel.create({
      fullName: fullName.trim(),
      content: content.trim(),
      rating,
      productId: foundProduct._id.toString(),
      userId,
      createdAt:
        session?.user.role === "admin" && newReview.createdAt
          ? new Date(newReview.createdAt)
          : Date.now(),
    });

    revalidatePath(`/products/${foundProduct.slug}`);

    return {
      review: mapReview(createdReview.toObject()),
      message: "Recenzie adăugată cu succes!",
      error: null,
    };
  } catch (error) {
    if (error instanceof ZodError) {
      return {
        review: null,
        message: null,
        error: error.issues[0].message,
      };
    }

    if (error instanceof Error) {
      return {
        review: null,
        message: null,
        error: error.message,
      };
    }

    return {
      review: null,
      message: null,
      error: "Ceva nu a mers bine!",
    };
  }
}
