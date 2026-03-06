"use client";

import AddProductReviewForm from "./AddProductReviewForm";
import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";
import ReviewsList from "./ReviewsList";
import Loader from "@/components/common/Loader";

import { useReviews } from "../hooks/useReviews";
import { cn } from "@/lib/utils/cn";

type Props = {
  productId: string;
};

export default function ReviewsSection({ productId }: Props) {
  const {
    reviews,
    currentPage,
    pagesCount,
    isInitialReviewsLoading,
    isActionLoading,
    isPageLoading,
    addProductReview,
    deleteProductReview,
    editProductReview,
    getPrevPage,
    getNextPage,
  } = useReviews(productId);

  const isLoading = isInitialReviewsLoading || isActionLoading || isPageLoading;

  return (
    <div className="flex flex-col gap-4">
      <AddProductReviewForm
        isLoading={isLoading}
        addProductReview={addProductReview}
      />

      <ReviewsList
        reviews={reviews}
        isLoading={isLoading}
        isInitialReviewsLoading={isInitialReviewsLoading}
        deleteProductReview={deleteProductReview}
        editProductReview={editProductReview}
      />

      {pagesCount > 1 && (
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          <div className="flex items-center gap-4 justify-self-center col-start-2">
            <Button
              size="auto"
              variant="empty"
              disabled={isLoading || currentPage <= 0}
              onClick={() => getPrevPage()}
              className={cn(
                "bg-primary text-white text-lg p-2.5 rounded-full",
                (isLoading || currentPage <= 0) &&
                  "opacity-50 cursor-not-allowed",
              )}
            >
              <Icon name="arrowLeft" />
            </Button>
            <div className="font-semibold">{currentPage + 1}</div>
            <Button
              size="auto"
              variant="empty"
              disabled={isLoading || currentPage >= pagesCount - 1}
              onClick={() => getNextPage()}
              className={cn(
                "bg-primary text-white text-lg p-2.5 rounded-full",
                (isLoading || currentPage >= pagesCount - 1) &&
                  "opacity-50 cursor-not-allowed",
              )}
            >
              <Icon name="arrowRight" />
            </Button>
          </div>
          {isPageLoading && <Loader variant="small" />}
        </div>
      )}
    </div>
  );
}
