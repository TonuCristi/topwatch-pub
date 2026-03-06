import { ButtonHTMLAttributes, DetailedHTMLProps, ReactNode } from "react";
import { cva, VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

const button = cva(["disabled:cursor-not-allowed cursor-pointer text-nowrap"], {
  variants: {
    variant: {
      primary:
        "bg-primary text-white border-2 border-primary rounded-md active:border-primary-hover active:bg-primary-hover hover:border-primary-hover hover:bg-primary-hover disabled:bg-primary-hover disabled:border-primary-hover transition-all p-2",
      secondary:
        "border-2 border-primary bg-white text-primary active:bg-white-hover active:border-white-hover hover:bg-white-hover hover:border-white-hover disabled:bg-white-hover disabled:border-white-hover rounded-md p-2 transition-all",
      empty: "",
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
});

type Props = DetailedHTMLProps<
  ButtonHTMLAttributes<HTMLButtonElement>,
  HTMLButtonElement
> &
  VariantProps<typeof button> & {
    children: ReactNode;
  };

export default function Button({
  children,
  variant,
  size,
  className,
  ...props
}: Props) {
  return (
    <button {...props} className={cn(button({ variant, size, className }))}>
      {children}
    </button>
  );
}
