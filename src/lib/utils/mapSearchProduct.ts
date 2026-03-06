import { SearchProduct, SearchProductResponse } from "../types/product";

export function mapSearchProduct(
  product: SearchProductResponse
): SearchProduct {
  const { _id, images, ...rest } = product;

  return { ...rest, id: _id.toString(), image: images[0] };
}
