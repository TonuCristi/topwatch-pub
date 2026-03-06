"use server";

import dbConnect from "@/lib/db";
import ProductModel from "@/lib/models/Product";
import ReviewModel from "@/lib/models/Review";
import { ReviewInput } from "@/lib/types/review";
import { revalidatePath } from "next/cache";
import { ZodError } from "zod";
import { getSession } from "../user/session";
import { reviewSchema } from "@/lib/validators/review.schema";

export async function editReview(
  reviewId: string,
  editedReview: ReviewInput,
  productId: string,
): Promise<{
  message: string | null;
  error: string | null;
}> {
  try {
    const session = await getSession();

    if (!session) {
      throw new Error("Neautorizat!");
    }

    await dbConnect();

    const foundProduct = await ProductModel.findById(productId);

    const { fullName, content, rating } = editedReview;

    const foundReview = await ReviewModel.findById(reviewId);

    if (!foundReview) {
      throw new Error("Această recenzie nu există!");
    }

    if (!foundProduct) {
      throw new Error("Acest produs nu există!");
    }

    await reviewSchema.parseAsync(editedReview);

    if (!(rating >= 1 && rating <= 5)) {
      throw new Error("Ratingul trebuie să fie între 1 și 5!");
    }

    if (
      session.user.role === "admin" ||
      session.user.role === "editor" ||
      (!!foundReview.userId &&
        foundReview.userId.toString() === session.user.id)
    ) {
      await ReviewModel.findByIdAndUpdate(
        reviewId,
        {
          fullName: fullName.trim(),
          content: content.trim(),
          rating,
          createdAt: editedReview.createdAt
            ? new Date(editedReview.createdAt)
            : foundReview.createdAt,
        },
        {
          timestamps: false,
          strict: false,
        },
      );

      revalidatePath(`/products/${foundProduct.slug}`);
      revalidatePath(`/admin/reviews`);

      return {
        message: "Recenzie editată cu succes!",
        error: null,
      };
    } else {
      throw new Error("Neautorizat!");
    }
  } catch (error) {
    if (error instanceof ZodError) {
      return {
        message: null,
        error: error.issues[0].message,
      };
    }

    if (error instanceof Error) {
      return {
        message: null,
        error: error.message,
      };
    }

    return {
      message: null,
      error: "Ceva nu a mers bine!",
    };
  }
}
