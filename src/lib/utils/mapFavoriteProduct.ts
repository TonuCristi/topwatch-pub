import { FavoriteProduct, FavoriteProductResponse } from "../types/favorite";

export function mapFavoriteProduct(
  product: FavoriteProductResponse
): FavoriteProduct {
  const { _id, images, ...rest } = product;

  return { ...rest, id: _id.toString(), image: images[0] };
}
