import z from "zod";
import { ObjectId } from "mongoose";
import { reviewFormSchema } from "../validators/reviewForm.schema";

export type ReviewResponse = {
  _id: ObjectId;
  fullName: string;
  content: string;
  rating: number;
  productId: ObjectId;
  userId?: ObjectId;
  createdAt: Date;
};

export type Review = {
  id: string;
  fullName: string;
  content: string;
  rating: number;
  productId: string;
  userId?: string;
  createdAt: Date;
};

export type ReviewForm = z.infer<typeof reviewFormSchema>;

export type ReviewInput = ReviewForm & {
  rating: number;
  createdAt?: string;
};

export type ReviewWithProduct = {
  id: string;
  fullName: string;
  content: string;
  rating: number;
  productName: string;
  productSlug: string;
  userId?: string;
  productId: string;
  createdAt: Date;
};

export type ReviewRespponeWithProductDetails = ReviewResponse & {
  productId: {
    _id: ObjectId;
    brand: string;
    code: string;
    slug: string;
  };
};
