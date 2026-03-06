import { CartProduct, CartProductResponse } from "../types/cart";

export function mapCartProduct(product: CartProductResponse): CartProduct {
  const { _id, images, ...rest } = product;

  return { ...rest, id: _id.toString(), image: images[0] };
}
