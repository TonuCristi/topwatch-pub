import { Review, ReviewResponse } from "../types/review";

export function mapReview(review: ReviewResponse): Review {
  const { _id, productId, userId, ...rest } = review;

  return {
    ...rest,
    id: _id.toString(),
    productId: productId.toString(),
    userId: userId ? userId.toString() : undefined,
  };
}
