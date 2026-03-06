import { ObjectId } from "mongoose";

export type CartProductResponse = {
  _id: ObjectId;
  brand: string;
  code: string;
  slug: string;
  images: string[];
  price: number;
};

export type CartProduct = {
  id: string;
  brand: string;
  code: string;
  slug: string;
  image: string;
  price: number;
};

export type CartItem = CartProduct & {
  quantity: number;
};
