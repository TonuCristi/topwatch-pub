import { useState } from "react";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Input from "@/components/common/input/Input";
import Textarea from "@/components/common/input/Textarea";
import Icon from "@/components/common/Icon";
import Button from "@/components/common/Button";
import InputContainer from "@/components/common/input/InputContainer";
import Message from "@/components/common/Message";

import { ReviewInput, ReviewForm } from "@/lib/types/review";
import { authClient } from "@/lib/auth/auth-client";
import { reviewFormSchema } from "@/lib/validators/reviewForm.schema";

type Props = {
  isLoading: boolean;
  addProductReview: (newReview: ReviewInput) => void;
};

export default function AddProductReviewForm({
  isLoading,
  addProductReview,
}: Props) {
  const methods = useForm<ReviewForm>({
    defaultValues: {
      fullName: "",
      content: "",
      createdAt: "",
    },
    resolver: zodResolver(reviewFormSchema),
  });

  const { data } = authClient.useSession();

  const canManageReview =
    data?.user.role === "admin" || data?.user.role === "editor";

  const [rating, setRating] = useState<number>(0);
  const [ratingIndex, setRatingIndex] = useState<number>(0);

  const stars = Array.from({ length: 5 }, (_, i) => i + 1);

  const {
    handleSubmit,
    formState: { errors },
    reset,
    setError,
  } = methods;

  const onSubmit: SubmitHandler<ReviewForm> = (data) => {
    if (rating === 0) {
      return setError("content", {
        type: "custom",
        message: "Nu uitați să alegeți un rating.",
      });
    }

    addProductReview({ ...data, rating });
    reset();
    setRating(0);
    setRatingIndex(0);
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <p className="font-semibold text-lg">
          Feedbackul tău ne ajută să ne îmbunătățim serviciile.
        </p>
        <div className="flex justify-between xs:items-center flex-col-reverse xs:flex-row gap-4">
          <InputContainer>
            <Input name="fullName" placeholder="Nume complet..." />
            {errors.fullName && errors.fullName.message && (
              <Message variant="error">{errors.fullName.message}</Message>
            )}
          </InputContainer>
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
                      star <= (ratingIndex || rating)
                        ? "filledStar"
                        : "emptyStar"
                    }
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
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
        <Button disabled={isLoading}>Adaugă recenzie</Button>
      </form>
    </FormProvider>
  );
}
