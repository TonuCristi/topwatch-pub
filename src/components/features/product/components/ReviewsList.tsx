import Loader from "@/components/common/Loader";
import ReviewCard from "./ReviewCard";

import { Review, ReviewInput } from "@/lib/types/review";

type Props = {
  reviews: Review[];
  isLoading: boolean;
  isInitialReviewsLoading: boolean;
  deleteProductReview: (productId: string) => void;
  editProductReview: (reviewId: string, editedReview: ReviewInput) => void;
};

export default function ReviewsList({
  reviews,
  isLoading,
  isInitialReviewsLoading,
  deleteProductReview,
  editProductReview,
}: Props) {
  if (isInitialReviewsLoading) {
    return (
      <div className="flex justify-center">
        <Loader variant="small" />
      </div>
    );
  }

  if (!reviews.length) {
    return (
      <p className="font-medium text-gray-400">
        Încă nu există recenzii. Spune-ne ce părere ai!
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-4">
      {reviews.map((review) => (
        <li key={review.id}>
          <ReviewCard
            review={review}
            isLoading={isLoading}
            deleteProductReview={deleteProductReview}
            editProductReview={editProductReview}
          />
        </li>
      ))}
    </ul>
  );
}
