import { DetailedHTMLProps, TextareaHTMLAttributes } from "react";
import { cva, VariantProps } from "class-variance-authority";
import { useFormContext } from "react-hook-form";

import { cn } from "@/lib/utils/cn";

const textarea = cva(
  ["outline-none placeholder:font-medium w-full text-base"],
  {
    variants: {
      variant: {
        primary: "border-2 border-zinc-400 p-2 rounded-md",
      },
      size: {
        full: "w-full",
        auto: "w-auto",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "full",
    },
  },
);

type Props = DetailedHTMLProps<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  HTMLTextAreaElement
> &
  VariantProps<typeof textarea> & {
    name: string;
  };

export default function Textarea({
  variant,
  size,
  className,
  name,
  ...props
}: Props) {
  const { register } = useFormContext();

  return (
    <textarea
      {...props}
      {...register(name)}
      className={cn(textarea({ variant, size, className }))}
    />
  );
}
