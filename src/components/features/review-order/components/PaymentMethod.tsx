"use client";

import { useFormContext, useWatch } from "react-hook-form";

import Icon from "@/components/common/Icon";
import Image from "next/image";
import Label from "@/components/common/input/Label";
import InputContainer from "@/components/common/input/InputContainer";

import { OrderDetailsForm } from "@/lib/types/reviewOrder";
import { cn } from "@/lib/utils/cn";

const paymentMethods = [
  {
    name: "Ramburs",
    value: "cash",
    disabled: false,
    icons: [<Icon key="handCoins" name="handCoins" />],
  },
  {
    name: "Card",
    value: "card",
    disabled: true,
    icons: [
      <Image
        loading="eager"
        key="visaCard"
        src="/images/visaCard.svg"
        alt="visa"
        width="25"
        height="25"
        unoptimized
      />,
      <Image
        loading="eager"
        key="masterCart"
        src="/images/masterCard.svg"
        alt="master"
        width="25"
        height="25"
        unoptimized
      />,
    ],
  },

  {
    name: "Pay",
    value: "applePay",
    disabled: true,
    icons: [<Icon key="applePay" name="applePay" />],
  },
] as const;

export default function PaymentMethod() {
  const { register } = useFormContext<OrderDetailsForm>();

  const watchedPaymentMethod = useWatch<OrderDetailsForm>({
    name: "paymentMethod",
  });

  return (
    <div className="px-4 sm:px-8 lg:pr-0 2xl:pl-0">
      <InputContainer>
        <Label>Metoda de plată</Label>
        <div className="grid grid-cols-1 sm:grid-cols-[repeat(3,10rem)] gap-2">
          {paymentMethods.map(({ name, value, disabled, icons }) => (
            <div key={name} className="relative">
              <input
                {...register("paymentMethod")}
                type="radio"
                value={value}
                disabled={disabled}
                className={cn(
                  "absolute w-full h-full opacity-0 cursor-pointer",
                  disabled && "cursor-not-allowed",
                )}
              />
              <div
                className={cn(
                  "border-2 border-primary rounded-md p-2 flex items-center justify-center gap-1",
                  watchedPaymentMethod === value && "bg-primary text-white",
                )}
              >
                <span className="text-2xl flex items-center gap-1">
                  {icons.map((icon, i) => (
                    <span key={i}>{icon}</span>
                  ))}
                </span>
                <span className="font-semibold">{name}</span>
              </div>
            </div>
          ))}
        </div>
      </InputContainer>

      <div className="text-xs mt-2 font-medium bg-zinc-200 p-1 rounded-sm inline-block">
        <p className="flex items-center gap-1">
          <span className="text-lg">
            <Icon name="info" />
          </span>
          <span>
            Momentan, pe site este disponibilă doar metoda de plată ramburs
            (plata la livrare).
          </span>
        </p>
      </div>
    </div>
  );
}
