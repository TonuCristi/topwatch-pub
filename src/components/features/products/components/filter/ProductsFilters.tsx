"use client";

import { useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";

import Icon from "@/components/common/Icon";
import ProductsFilter from "./ProductsFilter";
import Button from "@/components/common/Button";
import Loader from "@/components/common/Loader";

const brandFilters = [
  {
    name: "tommy-hilfiger",
    label: "Tommy Hilfiger",
  },
  {
    name: "citizen",
    label: "Citizen",
  },
  {
    name: "festina",
    label: "Festina",
  },
  {
    name: "fossil",
    label: "Fossil",
  },
  {
    name: "guess",
    label: "Guess",
  },
  {
    name: "michael-kors",
    label: "Michael Kors",
  },
  {
    name: "tissot",
    label: "Tissot",
  },
  {
    name: "emporio-armani",
    label: "Emporio Armani",
  },
  {
    name: "orient",
    label: "Orient",
  },
  {
    name: "seiko",
    label: "Seiko",
  },
  {
    name: "calvin-klein",
    label: "Calvin Klein",
  },
  {
    name: "armani-exchange",
    label: "Armani Exchange",
  },
  {
    name: "daniel-wellington",
    label: "Daniel Wellington",
  },
  {
    name: "lacoste",
    label: "Lacoste",
  },
  {
    name: "hugo-boss",
    label: "Hugo Boss",
  },
  {
    name: "maserati",
    label: "Maserati",
  },
  {
    name: "diesel",
    label: "Diesel",
  },
  {
    name: "swiss-military",
    label: "Swiss Military",
  },
];

const genderFilters = [
  {
    name: "man",
    label: "Masculin",
  },
  {
    name: "woman",
    label: "Feminin",
  },
];

const mechanismFilters = [
  {
    name: "mecanic",
    label: "Mecanic",
  },
  {
    name: "citizen-eco-drive",
    label: "Citizen Eco-Drive",
  },
  {
    name: "quartz",
    label: "Quartz",
  },
  {
    name: "automatic",
    label: "Automatic",
  },
  {
    name: "solar",
    label: "Solar",
  },
];

const priceFilters = [
  {
    name: "to5000",
    label: "Sub 5,000 lei",
  },
  {
    name: "from5000to10000",
    label: "5,000 lei - 10,000 lei",
  },
  {
    name: "from10000to20000",
    label: "10,000 lei - 20,000 lei",
  },
  {
    name: "from20000",
    label: "Peste 20,000 lei",
  },
];

type ProductFilterForm = {
  brand: {
    "tommy-hilfiger": boolean;
    citizen: boolean;
    festina: boolean;
    fossil: boolean;
    guess: boolean;
    "michael-kors": boolean;
    tissot: boolean;
    "emporio-armani": boolean;
    orient: boolean;
    seiko: boolean;
    "calvin-klein": boolean;
    "armani-exchange": boolean;
    "daniel-wellington": boolean;
    lacoste: boolean;
    "hugo-boss": boolean;
    maserati: boolean;
    diesel: boolean;
    "swiss-military": boolean;
  };
  gender: {
    man: boolean;
    woman: boolean;
  };
  mechanism: {
    mecanic: boolean;
    citizenEcoDrive: boolean;
    quartz: boolean;
    automatic: boolean;
    solar: boolean;
  };
  price: {
    to5000: boolean;
    from5000to10000: boolean;
    from10000to20000: boolean;
    from20000: boolean;
  };
};

type Props = {
  queryParams: { [key: string]: string | string[] | undefined };
};

export default function ProductsFilters({ queryParams }: Props) {
  const transformToFilters = (
    data: Record<string, string | string[] | undefined>,
  ) => {
    return Object.entries(data).reduce(
      (acc, [category, value]) => {
        if (!value) return acc;

        acc[category] = {};

        if (Array.isArray(value)) {
          value.forEach((v) => {
            acc[category][v] = true;
          });
        } else {
          acc[category][value] = true;
        }

        return acc;
      },
      {} as Record<string, Record<string, boolean>>,
    );
  };

  const appliedFilters = transformToFilters(queryParams);

  const initialFilters = {
    brand: {
      "tommy-hilfiger": false,
      citizen: false,
      festina: false,
      fossil: false,
      guess: false,
      "michael-kors": false,
      tissot: false,
      "emporio-armani": false,
      orient: false,
      seiko: false,
      "calvin-klein": false,
      "armani-exchange": false,
      "daniel-wellington": false,
      lacoste: false,
      "hugo-boss": false,
      maserati: false,
      diesel: false,
      "swiss-military": false,
    },
    gender: {
      man: false,
      woman: false,
    },
    mechanism: {
      mecanic: false,
      citizenEcoDrive: false,
      quartz: false,
      automatic: false,
      solar: false,
    },
    price: {
      to5000: false,
      from5000to10000: false,
      from10000to20000: false,
      from20000: false,
    },
  } as ProductFilterForm;

  const matchedFilters = Object.fromEntries(
    Object.entries(initialFilters).map(([group, values]) => [
      group,
      {
        ...values,
        ...(appliedFilters[group] ?? {}),
      },
    ]),
  ) as ProductFilterForm;

  const methods = useForm<ProductFilterForm>({
    defaultValues: matchedFilters,
  });

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [isLoading, startTransition] = useTransition();

  const onSubmit: SubmitHandler<ProductFilterForm> = (data) => {
    const initialParams = new URLSearchParams();

    const search = searchParams.get("s");
    const sort = searchParams.get("sort");

    if (search) initialParams.append("s", search);
    if (sort) initialParams.append("sort", sort);

    initialParams.delete("page");

    const newFilters = new URLSearchParams(initialParams);
    Object.entries(data).forEach(([category, values]) => {
      Object.entries(values).forEach(([filter, checked]) => {
        if (checked) {
          newFilters.append(category, filter);
        }
      });
    });

    startTransition(() => {
      router.push(`${pathname}?${newFilters.toString()}`);
    });
  };

  function handleResetFilters() {
    const initialParams = new URLSearchParams();

    const search = searchParams.get("s");
    const sort = searchParams.get("sort");

    if (search) initialParams.append("s", search);
    if (sort) initialParams.append("sort", sort);
    initialParams.delete("page");

    methods.reset(initialFilters);

    startTransition(() => {
      router.push(`${pathname}?${initialParams.toString()}`);
    });
  }

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 font-semibold">
            <Icon name="filter" />
            <span>Filtre</span>
          </h2>
          <Button
            size="auto"
            type="button"
            variant="empty"
            onClick={handleResetFilters}
            disabled={isLoading}
            className="font-medium"
          >
            Resetare
          </Button>
        </div>
        <ul className="divide-y-2 divide-zinc-300 flex flex-col">
          <li>
            <ProductsFilter name="brand" label="Brand" filters={brandFilters} />
          </li>
          <li>
            <ProductsFilter name="gender" label="Gen" filters={genderFilters} />
          </li>
          <li>
            <ProductsFilter
              name="mechanism"
              label="Mecanism"
              filters={mechanismFilters}
            />
          </li>
          <li>
            <ProductsFilter name="price" label="Preț" filters={priceFilters} />
          </li>
        </ul>
        <div className="flex items-center gap-2">
          <Button
            size="full"
            variant="empty"
            type="submit"
            disabled={isLoading}
            className="bg-section-gradient rounded-4xl p-2 text-white font-semibold"
          >
            Aplică
          </Button>
          {isLoading && <Loader variant="small" />}
        </div>
      </form>
    </FormProvider>
  );
}
