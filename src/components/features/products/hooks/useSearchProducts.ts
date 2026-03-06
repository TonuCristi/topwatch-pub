import { useEffect, useRef, useState } from "react";

import { SearchProduct } from "@/lib/types/product";

export function useSearchProducts() {
  const [products, setProducts] = useState<SearchProduct[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const abortControllerRef = useRef<AbortController | null>(null);

  async function searchProducts(search: string) {
    const searchValue = search.trim().toLowerCase();

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    if (!searchValue) {
      setProducts([]);
      setIsLoading(false);
      setError("");
      return;
    }

    setIsLoading(true);
    setError("");

    abortControllerRef.current = new AbortController();

    try {
      const res = await fetch(`/api/products/search?s=${searchValue}`, {
        signal: abortControllerRef.current.signal,
      });

      const data = await res.json();
      const products = data.products;
      setProducts(products);
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return;
      }

      if (error instanceof Error) {
        return setError(error.message);
      }

      setError("Ceva nu a mers bine!");
    } finally {
      setIsLoading(false);
    }
  }

  function clearProducts() {
    setProducts([]);
  }

  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  return { products, isLoading, error, clearProducts, searchProducts };
}
