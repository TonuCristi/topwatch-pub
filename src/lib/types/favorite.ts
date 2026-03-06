import { ObjectId } from "mongoose";

export type FavoriteProductResponse = {
  _id: ObjectId;
  brand: string;
  code: string;
  slug: string;
  images: string[];
  price: number;
};

export type FavoriteProduct = {
  id: string;
  brand: string;
  code: string;
  slug: string;
  image: string;
  price: number;
};

export type FavoriteItem = FavoriteProduct & {
  favoriteItemId: string;
};

export type FavoriteDocument = {
  _id: string;
  userId: string;
  productId: string;
};
