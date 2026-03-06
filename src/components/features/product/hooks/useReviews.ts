import { useEffect, useState, useTransition } from "react";
import toast from "react-hot-toast";

import { addReview } from "@/lib/actions/reviews/addReview";
import { ReviewInput, Review } from "@/lib/types/review";
import { getReviewsByProduct } from "@/lib/actions/reviews/getReviewsByProduct";
import { deleteReview } from "@/lib/actions/reviews/deleteReview";
import { editReview } from "@/lib/actions/reviews/editReview";

export function useReviews(productId: string) {
  const [isActionLoading, startActionTransition] = useTransition();
  const [isPageLoading, startPageTransition] = useTransition();
  const [isInitialReviewsLoading, setIsInitialReviewsLoading] =
    useState<boolean>(true);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [pagesCount, setPagesCount] = useState<number>(0);

  function addProductReview(newReview: ReviewInput) {
    startActionTransition(async () => {
      try {
        const {
          review,
          message,
          error: addReviewError,
        } = await addReview(newReview, productId);

        const {
          reviews,
          pagesCount,
          error: getReviewsError,
        } = await getReviewsByProduct(productId, 0);

        if (addReviewError) throw new Error(addReviewError);

        if (getReviewsError) throw new Error(getReviewsError);

        if (review) {
          setReviews(reviews);
          setCurrentPage(0);
          setPagesCount(pagesCount);
        }

        toast.success(message);
      } catch (error) {
        if (error instanceof Error) {
          toast.error(error.message);
        }
      }
    });
  }

  function deleteProductReview(reviewId: string) {
    startActionTransition(async () => {
      try {
        const { message, error: addReviewError } = await deleteReview(reviewId);

        const {
          reviews,
          pagesCount,
          page,
          error: getReviewsError,
        } = await getReviewsByProduct(productId, currentPage);

        if (addReviewError) throw new Error(addReviewError);

        if (getReviewsError) throw new Error(getReviewsError);

        setReviews(reviews);
        setCurrentPage(page);
        setPagesCount(pagesCount);

        toast.success(message);
      } catch (error) {
        if (error instanceof Error) {
          toast.error(error.message);
        }
      }
    });
  }

  function editProductReview(reviewId: string, editedReview: ReviewInput) {
    startActionTransition(async () => {
      try {
        const { message, error: addReviewError } = await editReview(
          reviewId,
          editedReview,
          productId,
        );

        const {
          reviews,
          pagesCount,
          page,
          error: getReviewsError,
        } = await getReviewsByProduct(productId, currentPage);

        if (addReviewError) throw new Error(addReviewError);

        if (getReviewsError) throw new Error(getReviewsError);

        setReviews(reviews);
        setCurrentPage(page);
        setPagesCount(pagesCount);

        toast.success(message);
      } catch (error) {
        if (error instanceof Error) {
          toast.error(error.message);
        }
      }
    });
  }

  function getPage(currentPage: number) {
    startPageTransition(async () => {
      try {
        const { reviews, pagesCount, page, error } = await getReviewsByProduct(
          productId,
          currentPage,
        );

        if (error) throw new Error(error);

        setReviews(reviews);
        setPagesCount(pagesCount);
        setCurrentPage(page);
      } catch (error) {
        if (error instanceof Error) {
          console.log(error.message);
        }
      }
    });
  }

  async function getPrevPage() {
    if (!(currentPage > 0)) return;

    const prevPage = currentPage - 1;

    getPage(prevPage);
  }

  async function getNextPage() {
    if (!(currentPage < pagesCount - 1)) return;

    const nextPage = currentPage + 1;

    getPage(nextPage);
  }

  useEffect(() => {
    async function getProductReviews(page: number) {
      try {
        const { reviews, pagesCount, error } = await getReviewsByProduct(
          productId,
          page,
        );

        if (error) throw new Error(error);

        setReviews(reviews);
        setPagesCount(pagesCount);
      } catch (error) {
        if (error instanceof Error) {
          toast.error(error.message);
        }
      } finally {
        setIsInitialReviewsLoading(false);
      }
    }

    getProductReviews(0);
  }, [productId]);

  return {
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
  };
}
