"use client";

import { Activity, ChangeEvent, FormEvent, MouseEvent, useState } from "react";

import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";
import Loader from "@/components/common/Loader";
import SearchProductsResults from "./SearchProductsResults";

import { useSearchProducts } from "../../hooks/useSearchProducts";
import { useSearchProductsQuery } from "../../hooks/useSearchProductsQuery";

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
  } = useSearchProductsQuery("/products");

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
        className="border-2 border-white rounded-4xl h-min w-full flex items-center gap-2 text-white overflow-hidden"
      >
        <input
          type="text"
          name="search"
          placeholder="Caută model..."
          autoComplete="off"
          value={search}
          onChange={handleSearch}
          disabled={isSearchQueryLoading}
          className="py-2 pl-3 md:py-4 md:pl-6 w-full md:text-lg placeholder:text-white disabled:cursor-not-allowed"
        />
        {isSearchQueryLoading ? (
          <Loader variant="small" color="white" />
        ) : (
          <Button
            size="auto"
            variant="empty"
            type="button"
            aria-label="Clear search"
            onClick={handleClearSearch}
            className="py-2 px-2 md:py-4 *:stroke-3 text-lg"
          >
            <Icon name="xMark" />
          </Button>
        )}
        <Button
          size="auto"
          variant="empty"
          aria-label="Search"
          disabled={isSearchQueryLoading}
          className="py-2 pl-2 pr-3 md:py-4 md:pr-6 *:stroke-3 text-lg"
        >
          <Icon name="search" />
        </Button>
      </form>
      <Activity mode={!!products.length ? "visible" : "hidden"}>
        <div className="absolute top-full left-0 w-full mt-2 text-primary p-2 md:p-4 bg-white rounded-md shadow-xl z-10 h-min">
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
