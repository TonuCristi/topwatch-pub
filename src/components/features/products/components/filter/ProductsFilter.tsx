"use client";

import { useState } from "react";

import Icon from "@/components/common/Icon";
import Button from "@/components/common/Button";
import ProductsFilterItem from "./ProductsFilterItem";

import { useWatch } from "react-hook-form";
import { cn } from "@/lib/utils/cn";

export type Filter = {
  name: string;
  label: string;
};

type Props = {
  name: string;
  label: string;
  filters: Filter[];
};

export default function ProductsFilter({ name, label, filters }: Props) {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const filterCategory = useWatch({
    name,
  });

  const count = Object.values(filterCategory).filter((check) => check).length;

  return (
    <div className="flex flex-col">
      <Button
        variant="empty"
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-2 py-4"
      >
        <p className="font-semibold text-md">{label}</p>
        {count > 0 && (
          <div className="w-6 h-4 rounded-full bg-section-gradient text-white text-xs font-semibold ml-auto">
            {count}
          </div>
        )}
        <div className={cn(count === 0 && "ml-auto")}>
          {isOpen ? <Icon name="minus" /> : <Icon name="plus" />}
        </div>
      </Button>
      {isOpen && (
        <ul className="bg-white rounded-md px-2 pb-4 flex flex-col gap-2">
          {filters.map((filter) => (
            <li key={filter.name}>
              <ProductsFilterItem name={name} filter={filter} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
