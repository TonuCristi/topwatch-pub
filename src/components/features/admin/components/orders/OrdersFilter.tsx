"use client";

import { useEffect, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";

import Loader from "@/components/common/Loader";

import { OrderStatus } from "@/lib/types/order";

type FilterType = {
  value: OrderStatus;
  label: string;
};

const sortTypes: FilterType[] = [
  { value: "pending", label: "Înregistrate" },
  { value: "processing", label: "În procesare" },
  { value: "shipped", label: "Expediate" },
  { value: "delivered", label: "Livrate" },
  { value: "cancelled", label: "Anulate" },
];

type Props = {
  status: OrderStatus;
};

export default function OrdersFilter({ status }: Props) {
  const { register, subscribe } = useForm({
    defaultValues: {
      status,
    },
  });

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [isLoading, startTransition] = useTransition();

  useEffect(() => {
    const callback = subscribe({
      formState: {
        values: true,
      },
      callback: ({ values }) => {
        const filters = new URLSearchParams();

        const page = searchParams.get("page");

        if (page) {
          filters.append("page", "1");
        }

        filters.set("status", values.status);

        startTransition(() => {
          router.push(`${pathname}?${filters.toString()}`);
        });
      },
    });

    return () => callback();
  }, [subscribe, pathname, router, searchParams]);

  return (
    <div className="flex items-center flex-row-reverse sm:flex-row gap-2">
      {isLoading && <Loader variant="small" />}
      <div className="flex items-center gap-2 font-semibold h-8">
        <label htmlFor="filter-select">Status:</label>
        <select
          id="filter-select"
          disabled={isLoading}
          {...register("status")}
          className="w-full"
        >
          {sortTypes.map((sortType) => (
            <option key={sortType.value} value={sortType.value}>
              {sortType.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
