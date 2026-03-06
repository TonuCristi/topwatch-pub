import { useTransition } from "react";
import toast from "react-hot-toast";

import { deleteReview } from "@/lib/actions/reviews/deleteReview";

export function useDeleteReview() {
  const [isLoading, startTransition] = useTransition();

  function deleteProductReview(reviewId: string) {
    startTransition(async () => {
      try {
        const { message, error } = await deleteReview(reviewId);

        if (error) throw new Error(error);

        toast.success(message);
      } catch (error) {
        if (error instanceof Error) {
          toast.error(error.message);
        }
      }
    });
  }

  return { isLoading, deleteProductReview };
}
