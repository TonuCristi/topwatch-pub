import { Product, ProductResponse } from "../types/product";

export function mapProduct(product: ProductResponse): Product {
  const { _id, ...rest } = product;

  return { ...rest, id: _id.toString() };
}
