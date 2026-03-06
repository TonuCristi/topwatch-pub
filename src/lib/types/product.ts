import { ObjectId } from "mongoose";

export type ProductResponse = {
  _id: ObjectId;
  brand: string;
  code: string;
  slug: string;
  images: string[];
  category: string;
  price: number;
  gender: string;
  mechanism: string;
  waterResistance: string;
  caseDiameter: string;
  caseMaterial: string;
  bandDetails: string;
  caseShape: string;
  glassMaterial: string;
  isAvailable: boolean;
  isFavorite: boolean;
  reviewsCount: number;
  rating: number;
};

export type Product = {
  id: string;
  brand: string;
  code: string;
  slug: string;
  images: string[];
  category: string;
  price: number;
  gender: string;
  mechanism: string;
  waterResistance: string;
  caseDiameter: string;
  caseMaterial: string;
  bandDetails: string;
  caseShape: string;
  glassMaterial: string;
  isAvailable: boolean;
  isFavorite: boolean;
  reviewsCount: number;
  rating: number;
};

export type SearchProductResponse = {
  _id: ObjectId;
  slug: string;
  brand: string;
  code: string;
  images: string[];
  price: number;
};

export type SearchProduct = {
  id: string;
  slug: string;
  brand: string;
  code: string;
  image: string;
  price: number;
};

export type BRAND_FILTER =
  | "tommy-hilfiger"
  | "citizen"
  | "festina"
  | "fossil"
  | "guess"
  | "michael-kors"
  | "tissot"
  | "emporio-armani"
  | "orient"
  | "seiko"
  | "calvin-klein"
  | "armani-exchange"
  | "daniel-wellington"
  | "lacoste"
  | "hugo-boss"
  | "maserati"
  | "diesel"
  | "swiss-military";
