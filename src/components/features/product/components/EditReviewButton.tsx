import { useState } from "react";

import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";
import Overlay from "@/components/common/Overlay";
import EditProductReviewForm from "./EditProductReviewForm";

import { Review, ReviewInput } from "@/lib/types/review";

type Props = {
  review: Review;
  isLoading: boolean;
  editProductReview: (
    reviewId: string,
    editedReview: ReviewInput,
    productId: string,
  ) => void;
};

export default function EditReviewButton({
  review,
  isLoading,
  editProductReview,
}: Props) {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <>
      <Button
        variant="empty"
        onClick={() => setIsOpen(true)}
        className="text-blue-500 text-lg"
      >
        <Icon name="pencil" />
      </Button>
      {isOpen && (
        <Overlay>
          <div className="w-full xxs:w-5/6 sm:w-md bg-white rounded-xl flex flex-col gap-4 p-4">
            <Button
              variant="empty"
              onClick={() => setIsOpen(false)}
              className="*:stroke-3 text-lg w-8 h-8 border-2 border-primary text-primary shrink-0 flex items-center justify-center rounded-full self-end"
            >
              <Icon name="xMark" />
            </Button>
            <h2 className="text-lg font-semibold">Editeză recenzia</h2>
            <EditProductReviewForm
              review={review}
              isLoading={isLoading}
              editProductReview={editProductReview}
            />
          </div>
        </Overlay>
      )}
    </>
  );
}
