"use client";

import { useState } from "react";

import ProductsSort from "@/components/features/products/components/ProductsSort";
import SearchProducts from "./SearchProducts";
import ProductsFilters from "@/components/features/products/components/filter/ProductsFilters";
import Overlay from "@/components/common/Overlay";
import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";

type Props = {
  queryParams: { [key: string]: string | string[] | undefined };
};

export default function ProductsControls({ queryParams }: Props) {
  const [isFiltersOpen, setIsFiltersOpen] = useState<boolean>(false);

  return (
    <>
      <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-[30fr_40fr_30fr] xl:grid-cols-[25fr_50fr_25fr] items-center gap-4">
        <Button onClick={() => setIsFiltersOpen(true)}>Filtre</Button>
        <div className="row-start-1 xs:col-span-2 lg:col-span-1 lg:col-start-2">
          <SearchProducts />
        </div>
        <div className="row-start-3 xs:row-start-2 xs:col-start-2 lg:col-start-3 lg:row-start-1">
          <ProductsSort />
        </div>
      </div>

      {isFiltersOpen && (
        <Overlay>
          <div className="w-full xxs:w-5/6 sm:w-md h-11/12 xs:h-2/3 bg-white rounded-xl flex flex-col">
            <Button
              variant="empty"
              onClick={() => setIsFiltersOpen(false)}
              className="*:stroke-3 text-lg w-8 h-8 border-2 border-primary text-primary shrink-0 flex items-center justify-center rounded-full self-end mt-5 mr-5"
            >
              <Icon name="xMark" />
            </Button>
            <div className="py-4 sm:py-8 px-8 overflow-auto">
              <ProductsFilters queryParams={queryParams} />
            </div>
          </div>
        </Overlay>
      )}
    </>
  );
}
