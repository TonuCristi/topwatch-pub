import Pagination from "@/components/common/pagination/Pagination";
import ProductCard from "@/components/features/admin/components/products/ProductCard";
import ProductsControls from "@/components/features/admin/components/products/ProductsControl";

import { getProducts } from "@/lib/actions/products/getProducts";
import { PRODUCTS_ADMIN_PER_PAGE } from "@/lib/constants";
import { mapProductSearchParams } from "@/lib/utils/mapProductSearchParams";

export const metadata = {
  title: "Admin produse - TopWatch.md",
  description:
    "Administrare produse: adăugare, editare, ștergere și gestionare stocuri.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const queryParams = await searchParams;

  const mappedQueryParams = mapProductSearchParams({
    ...queryParams,
    perPage: PRODUCTS_ADMIN_PER_PAGE,
  });

  const { products, pagesCount, error } = await getProducts(mappedQueryParams);

  if (error) {
    return <div className="min-h-dvh">{error}</div>;
  }

  return (
    <div className="flex flex-col gap-8">
      <ProductsControls queryParams={queryParams} />

      <div className="xl:col-start-2 xl:row-start-2">
        {products.length > 0 ? (
          <ul className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
            {products.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="font-medium">Nu au fost găsite produse.</p>
        )}
      </div>

      {pagesCount > 1 && (
        <div className="self-center">
          <Pagination pagesCount={pagesCount} />
        </div>
      )}
    </div>
  );
}
