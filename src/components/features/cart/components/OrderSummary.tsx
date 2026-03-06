"use client";

import { FormProvider, useForm } from "react-hook-form";

import Input from "@/components/common/input/Input";
import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";
import CustomLink from "@/components/common/CustomLink";

import { formatPrice } from "@/lib/utils/formatPrice";

type Props = {
  subtotal: number;
  total: number;
};

export default function OrderSummary({ subtotal, total }: Props) {
  const methods = useForm({
    defaultValues: {
      promoCode: "",
    },
  });

  return (
    <FormProvider {...methods}>
      <div className="border-2 border-zinc-300 rounded-md h-min p-4 flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Detalii comandă</h2>

        <div className="flex flex-col gap-2 font-medium text-gray-400 border-b-2 border-zinc-300 pb-4">
          <p className="flex items-center justify-between gap-2">
            <span>Subtotal</span>
            <span className="text-primary font-semibold">
              {formatPrice(subtotal)}
            </span>
          </p>
          <p className="flex items-center justify-between gap-2">
            <span>Reducere</span>
            <span className="text-primary font-semibold">0 lei</span>
          </p>
          <p className="flex items-center justify-between gap-2">
            <span>Livrare</span>
            <span className="text-success font-semibold">gratuit</span>
          </p>
        </div>

        <p className="flex items-center justify-between gap-2">
          <span className="text-lg font-bold">Total</span>
          <span className="text-primary font-bold text-2xl">
            {formatPrice(total)}
          </span>
        </p>

        {/* <form className="grid grid-cols-[80fr_20fr] items-center gap-2">
          <Input
            name="promoCode"
            placeholder="Adaugă promo cod"
            leftIcon={<Icon name="tag" />}
            className="w-full"
          />
          <Button size="auto">Aplică</Button>
        </form> */}

        <CustomLink
          href="/review-order"
          className="py-3 font-bold text-center flex items-center justify-center gap-2"
        >
          <span>Continuă comanda</span>
          <span className="*:stroke-4 bg-white text-primary rounded-full w-5 h-5 flex items-center justify-center">
            <Icon name="right" />
          </span>
        </CustomLink>
      </div>
    </FormProvider>
  );
}
