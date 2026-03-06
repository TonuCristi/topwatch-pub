"use client";

import Icon from "@/components/common/Icon";
import DeleteReviewButton from "@/components/features/product/components/DeleteReviewButton";
import EditReviewButton from "@/components/features/product/components/EditReviewButton";

import { authClient } from "@/lib/auth/auth-client";
import { ReviewWithProduct } from "@/lib/types/review";
import { useDeleteReview } from "../../hooks/useDeleteReview";
import { cn } from "@/lib/utils/cn";
import { useEditReview } from "../../hooks/useEditReview";

type Props = {
  review: ReviewWithProduct;
};

export default function ReviewCard({ review }: Props) {
  const { data } = authClient.useSession();

  const { isLoading: isDeleteLoading, deleteProductReview } = useDeleteReview();
  const { isLoading: isEditLoading, editProductReview } = useEditReview();

  const { id, fullName, content, rating, createdAt } = review;

  const date = new Date(createdAt).toLocaleDateString();

  const stars = Array.from({ length: 5 }, (_, i) => i + 1);

  const canManageReview =
    data?.user.role === "admin" || data?.user.role === "editor";

  return (
    <div className="border border-zinc-200 p-4 rounded-md">
      <div className="pb-4 mb-4 border-b border-zinc-200 flex flex-col xxs:flex-row xxs:items-center gap-4">
        <div className="flex gap-4">
          <span className="text-5xl text-blue-950 bg-clip-text flex items-center justify-center w-min">
            <Icon name="userCircle" />
          </span>
          <div className="flex flex-col gap-1">
            <span className="font-semibold">{fullName}</span>
            <span className="text-zinc-400 font-medium">{date}</span>
          </div>
        </div>

        <div
          className={cn(
            "flex items-center gap-4 xs:flex-row xs:ml-auto",
            canManageReview
              ? "justify-between flex-row-reverse"
              : "justify-items-start",
          )}
        >
          {canManageReview && (
            <div className="flex items-center gap-4">
              <DeleteReviewButton
                isLoading={isDeleteLoading}
                deleteProductReview={() => deleteProductReview(id)}
              />
              <EditReviewButton
                review={review}
                isLoading={isEditLoading}
                editProductReview={editProductReview}
              />
            </div>
          )}
          <div className="text-lg flex items-center text-yellow-500">
            {stars.map((star) => (
              <span key={star}>
                {star <= rating ? (
                  <Icon name="filledStar" />
                ) : (
                  <Icon name="emptyStar" />
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
      <p className="text-zinc-400 font-medium">{`"${content}"`}</p>
    </div>
  );
}
