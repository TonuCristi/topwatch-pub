import Loader from "@/components/common/Loader";
import SearchProductResult from "./SearchProductResult";

import { SearchProduct } from "@/lib/types/product";

type Props = {
  products: SearchProduct[];
  isLoading: boolean;
  error: string;
  closeSearch: () => void;
};

export default function SearchProductsResults({
  products,
  isLoading,
  error,
  closeSearch,
}: Props) {
  if (error) {
    return <p>{error}</p>;
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center">
        <Loader variant="small" />
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-1">
      {products.map((product) => (
        <li key={product.id} onClick={closeSearch}>
          <SearchProductResult product={product} />
        </li>
      ))}
    </ul>
  );
}
