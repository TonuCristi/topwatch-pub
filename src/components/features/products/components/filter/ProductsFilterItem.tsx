"use client";

import { useFormContext, useWatch } from "react-hook-form";

import { Filter } from "./ProductsFilter";
import { cn } from "@/lib/utils/cn";

type Props = {
  name: string;
  filter: Filter;
};

export default function ProductsFilterItem({ name, filter }: Props) {
  const { register } = useFormContext();

  const isChecked = useWatch({
    name: `${name}.${filter.name}`,
  });

  return (
    <div className="relative flex items-center gap-2">
      <input
        type="checkbox"
        {...register(`${name}.${filter.name}`)}
        className="absolute top-0 left-0 h-full w-full opacity-0"
      />
      <div
        className={cn(
          "bg-white border-2 border-zinc-300 w-4 h-4 rounded-full flex items-center justify-center",
          isChecked && "border-primary",
        )}
      >
        {isChecked && <div className="bg-primary w-2 h-2 rounded-full"></div>}
      </div>
      <p className="font-medium">{filter.label}</p>
    </div>
  );
}
