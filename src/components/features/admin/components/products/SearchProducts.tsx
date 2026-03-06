"use client";

import { Activity, ChangeEvent, FormEvent, MouseEvent, useState } from "react";

import SearchProductsResults from "@/components/features/products/components/search/SearchProductsResults";
import Loader from "@/components/common/Loader";
import Icon from "@/components/common/Icon";
import Button from "@/components/common/Button";

import { useSearchProducts } from "@/components/features/products/hooks/useSearchProducts";
import { useSearchProductsQuery } from "@/components/features/products/hooks/useSearchProductsQuery";

export default function SearchProducts() {
  const [search, setSearch] = useState<string>("");

  const {
    products,
    isLoading: isSearchLoading,
    error,
    clearProducts,
    searchProducts,
  } = useSearchProducts();

  const {
    isLoading: isSearchQueryLoading,
    clearSearch,
    submitSearch,
  } = useSearchProductsQuery("/admin/products");

  function handleSearch(e: ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;

    setSearch(value);
    searchProducts(value);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (products.length) {
      clearProducts();
    }

    submitSearch(search);
  }

  function handleClearSearch(e: MouseEvent<HTMLButtonElement>) {
    e.preventDefault();

    if (search) {
      setSearch("");
    }

    if (products.length) {
      clearProducts();
    }

    clearSearch();
  }

  return (
    <div className="relative">
      <form
        onSubmit={handleSubmit}
        className="border-2 border-primary rounded-4xl w-full flex items-center gap-2 text-primary overflow-hidden"
      >
        <input
          type="text"
          name="search"
          placeholder="Caută model..."
          autoComplete="off"
          value={search}
          onChange={handleSearch}
          disabled={isSearchQueryLoading}
          className="py-2 pl-3 md:pl-6 w-full font-medium placeholder:text-primary placeholder:font-medium disabled:cursor-not-allowed"
        />
        {isSearchQueryLoading ? (
          <Loader variant="small" color="gray" />
        ) : (
          <Button
            size="auto"
            variant="empty"
            type="button"
            aria-label="Clear search"
            onClick={handleClearSearch}
            className="py-1 px-1 *:stroke-3 text-lg"
          >
            <Icon name="xMark" />
          </Button>
        )}
        <Button
          size="auto"
          variant="empty"
          aria-label="Search"
          disabled={isSearchQueryLoading}
          className="py-1 pl-1 pr-3 md:pr-6 *:stroke-3 text-lg"
        >
          <Icon name="search" />
        </Button>
      </form>
      <Activity mode={!!products.length ? "visible" : "hidden"}>
        <div className="absolute top-full left-0 w-full mt-2 text-primary p-2 md:p-4 bg-white rounded-md shadow-xl z-20 h-min">
          <SearchProductsResults
            products={products}
            isLoading={isSearchLoading}
            error={error}
            closeSearch={() => {
              clearProducts();
              setSearch("");
            }}
          />
        </div>
      </Activity>
    </div>
  );
}
