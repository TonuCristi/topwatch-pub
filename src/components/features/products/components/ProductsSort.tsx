"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChangeEvent, useState, useTransition } from "react";

type SortType = {
  value: "popularity" | "price_asc" | "price_desc";
  label: string;
};

const sortTypes: SortType[] = [
  { value: "popularity", label: "Populare" },
  { value: "price_asc", label: "Preț crescător" },
  { value: "price_desc", label: "Preț descrescător" },
];

export default function ProductsSort() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [isLoading, startTransition] = useTransition();

  const [sort, setSort] = useState<SortType["value"]>(
    (searchParams.get("sort") as SortType["value"]) || sortTypes[0].value,
  );

  function handleSortChange(e: ChangeEvent<HTMLSelectElement>) {
    const sortType = e.target.value as SortType["value"];
    setSort(sortType);

    const params = new URLSearchParams(searchParams);

    params.delete("page");

    params.set("sort", sortType);

    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`);
    });
  }

  return (
    <div className="flex items-center gap-2 font-semibold">
      <label htmlFor="sort-select">Sort:</label>
      <select
        id="sort-select"
        name="sort"
        disabled={isLoading}
        value={sort}
        onChange={handleSortChange}
        className="w-full"
      >
        {sortTypes.map((sortType) => (
          <option key={sortType.value} value={sortType.value}>
            {sortType.label}
          </option>
        ))}
      </select>
    </div>
  );
}
