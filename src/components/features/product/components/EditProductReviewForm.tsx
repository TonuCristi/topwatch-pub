import { useState } from "react";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Input from "@/components/common/input/Input";
import Textarea from "@/components/common/input/Textarea";
import Icon from "@/components/common/Icon";
import Button from "@/components/common/Button";
import InputContainer from "@/components/common/input/InputContainer";
import Message from "@/components/common/Message";

import { ReviewInput, ReviewForm, Review } from "@/lib/types/review";
import { authClient } from "@/lib/auth/auth-client";
import { reviewFormSchema } from "@/lib/validators/reviewForm.schema";

type Props = {
  review: Review;
  isLoading: boolean;
  editProductReview: (
    reviewId: string,
    editedReview: ReviewInput,
    productId: string,
  ) => void;
};

export default function EditProductReviewForm({
  review,
  isLoading,
  editProductReview,
}: Props) {
  const {
    id,
    fullName,
    content,
    rating: reviewRating,
    createdAt,
    productId,
  } = review;

  const methods = useForm<ReviewForm>({
    defaultValues: {
      fullName: fullName,
      content: content,
      createdAt: new Date(createdAt).toISOString().split("T")[0],
    },
    resolver: zodResolver(reviewFormSchema),
  });

  const { data } = authClient.useSession();

  const canManageReview =
    data?.user.role === "admin" || data?.user.role === "editor";

  const [rating, setRating] = useState<number>(reviewRating);
  const [ratingIndex, setRatingIndex] = useState<number>(0);

  const stars = Array.from({ length: 5 }, (_, i) => i + 1);

  const {
    handleSubmit,
    formState: { errors },
    setError,
  } = methods;

  const onSubmit: SubmitHandler<ReviewForm> = (data) => {
    if (rating === 0) {
      return setError("content", {
        type: "custom",
        message: "Nu uitați să alegeți un rating.",
      });
    }

    editProductReview(id, { ...data, rating }, productId);
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <span className="font-semibold">Rating:</span>
          <div
            onMouseLeave={() => setRatingIndex(0)}
            className="text-3xl flex items-center gap-1 text-yellow-500"
          >
            {stars.map((star) => (
              <div
                key={star}
                onMouseEnter={() => setRatingIndex(star)}
                onClick={() => setRating(star)}
                className="cursor-pointer"
              >
                <Icon
                  name={
                    star <= (ratingIndex || rating) ? "filledStar" : "emptyStar"
                  }
                />
              </div>
            ))}
          </div>
        </div>
        <InputContainer>
          <Input name="fullName" placeholder="Nume complet..." />
          {errors.fullName && errors.fullName.message && (
            <Message variant="error">{errors.fullName.message}</Message>
          )}
        </InputContainer>
        <InputContainer>
          <Textarea name="content" rows={4} placeholder="Scrie o recenzie..." />
          {errors.content && errors.content.message && (
            <Message variant="error">{errors.content.message}</Message>
          )}
        </InputContainer>
        {canManageReview && (
          <InputContainer>
            <Input name="createdAt" type="date" placeholder="Data creării..." />
            {errors.createdAt && errors.createdAt.message && (
              <Message variant="error">{errors.createdAt.message}</Message>
            )}
          </InputContainer>
        )}
        <Button disabled={isLoading}>Salvează</Button>
      </form>
    </FormProvider>
  );
}
