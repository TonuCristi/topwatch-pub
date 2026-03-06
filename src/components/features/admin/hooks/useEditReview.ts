import { useTransition } from "react";
import toast from "react-hot-toast";

import { editReview } from "@/lib/actions/reviews/editReview";
import { ReviewInput } from "@/lib/types/review";

export function useEditReview() {
  const [isLoading, startTransition] = useTransition();

  function editProductReview(
    reviewId: string,
    editedReview: ReviewInput,
    productId: string,
  ) {
    startTransition(async () => {
      try {
        const { message, error } = await editReview(
          reviewId,
          editedReview,
          productId,
        );

        if (error) throw new Error(error);

        toast.success(message);
      } catch (error) {
        if (error instanceof Error) {
          toast.error(error.message);
        }
      }
    });
  }

  return { isLoading, editProductReview };
}
