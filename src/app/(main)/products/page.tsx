import { Metadata } from "next";

import Breadcrump from "@/components/common/Breadcrump";
import ProductsList from "@/components/features/products/components/ProductsList";
import ProductsSort from "@/components/features/products/components/ProductsSort";
import RequestProductsSection from "@/components/features/products/components/RequestProductsSection";
import Pagination from "@/components/common/pagination/Pagination";
import SearchProducts from "@/components/features/products/components/search/SearchProducts";
import ProductsFilters from "@/components/features/products/components/filter/ProductsFilters";

import { getProducts } from "@/lib/actions/products/getProducts";
import { mapProductSearchParams } from "@/lib/utils/mapProductSearchParams";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}): Promise<Metadata> {
  const queryParams = await searchParams;

  const brand =
    typeof queryParams.brand === "string" ? queryParams.brand : undefined;

  const genderSlug =
    queryParams.gender === "man" || queryParams.gender === "woman"
      ? queryParams.gender
      : undefined;

  if (brand && genderSlug) {
    return {
      title: "Caută | TopWatch.md",
      description:
        "Răsfoiește colecția noastră de ceasuri de calitate și stil.",
      alternates: {
        canonical: "https://www.topwatch.md/products",
      },
      openGraph: {
        title: "Caută | TopWatch.md",
        description:
          "Răsfoiește colecția noastră de ceasuri de calitate și stil.",
        url: "/products",
        images: [
          {
            url: "/images/tw-logo.png",
            width: 1200,
            height: 630,
            alt: "TopWatch.md - Colecție ceasuri",
          },
        ],
      },
    };
  }

  if (brand) {
    const brandLabel = brand
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

    return {
      title: `Ceasuri ${brandLabel} | TopWatch.md`,
      description: `Descoperă ceasuri ${brandLabel} originale. Livrare rapidă din TopWatch.md.`,
      alternates: {
        canonical: `https://www.topwatch.md/products?brand=${brand}`,
      },
      openGraph: {
        title: `Ceasuri ${brandLabel} | TopWatch.md`,
        description: `Descoperă ceasuri ${brandLabel} originale. Livrare rapidă din TopWatch.md.`,
        url: `/products?brand=${brand}`,
        images: [
          {
            url: "/images/tw-logo.png",
            width: 1200,
            height: 630,
            alt: `Ceasuri ${brandLabel} | TopWatch.md`,
          },
        ],
      },
    };
  }

  if (genderSlug) {
    const genderLabel = genderSlug === "man" ? "bărbați" : "femei";

    return {
      title: `Ceasuri ${genderLabel} | TopWatch.md`,
      description: `Descoperă ceasuri ${genderLabel}. Livrare rapidă din TopWatch.md.`,
      alternates: {
        canonical: `https://www.topwatch.md/products?gender=${genderSlug}`,
      },
      openGraph: {
        title: `Ceasuri ${genderLabel} | TopWatch.md`,
        description: `Descoperă ceasuri ${genderLabel}. Livrare rapidă din TopWatch.md.`,
        url: `/products?gender=${genderSlug}`,
        images: [
          {
            url: "/images/tw-logo.png",
            width: 1200,
            height: 630,
            alt: `Ceasuri ${genderLabel} | TopWatch.md`,
          },
        ],
      },
    };
  }

  return {
    title: "Caută | TopWatch.md",
    description: "Răsfoiește colecția noastră de ceasuri de calitate și stil.",
    alternates: {
      canonical: "https://www.topwatch.md/products",
    },
    openGraph: {
      title: "Caută | TopWatch.md",
      description:
        "Răsfoiește colecția noastră de ceasuri de calitate și stil.",
      url: "/products",
      images: [
        {
          url: "/images/tw-logo.png",
          width: 1200,
          height: 630,
          alt: "TopWatch.md - Colecție ceasuri",
        },
      ],
    },
  };
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const queryParams = await searchParams;

  const mappedQueryParams = mapProductSearchParams(queryParams);

  const { products, pagesCount, error } = await getProducts(mappedQueryParams);

  if (error) {
    return <div className="min-h-dvh">{error}</div>;
  }

  return (
    <div className="min-h-dvh pb-8 flex flex-col gap-8">
      <div className="px-4 sm:px-8 2xl:px-0">
        <Breadcrump />
      </div>

      <RequestProductsSection>
        <SearchProducts />
      </RequestProductsSection>

      <div className="grid grid-cols-1 xl:grid-cols-[20fr_80fr] gap-8 px-4 sm:px-8 2xl:px-0">
        <div className="xl:col-start-2 flex xs:items-center flex-col xs:flex-row justify-between gap-4 xs:gap-2">
          <h1 className="font-bold text-xl sm:text-2xl">
            Caută ceasul potrivit
          </h1>
          <ProductsSort />
        </div>

        <div className="xl:row-start-2">
          <ProductsFilters queryParams={queryParams} />
        </div>

        <div className="xl:col-start-2 xl:row-start-2">
          {products.length > 0 ? (
            <ProductsList products={products} />
          ) : (
            <p className="font-medium">Nu au fost găsite produse.</p>
          )}
        </div>

        {pagesCount > 1 && (
          <div className="xl:col-start-2 justify-self-center">
            <Pagination pagesCount={pagesCount} />
          </div>
        )}
      </div>

      <div className="xl:col-start-2 block md:hidden">
        <RequestProductsSection />
      </div>
    </div>
  );
}
