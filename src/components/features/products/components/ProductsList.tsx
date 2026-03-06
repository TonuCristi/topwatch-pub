import ProductCard from "./ProductCard";

import { Product } from "@/lib/types/product";

type Props = {
  products: Product[];
};

export default function ProductsList({ products }: Props) {
  return (
    <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard size="auto" product={product} />
        </li>
      ))}
    </ul>
  );
}
