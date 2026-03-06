import { AnchorHTMLAttributes, DetailedHTMLProps, ReactNode } from "react";
import { cva, VariantProps } from "class-variance-authority";

import Link, { LinkProps } from "next/link";

import { cn } from "@/lib/utils/cn";

const link = cva(["inline-block text-nowrap"], {
  variants: {
    variant: {
      primary:
        "bg-primary border-2 border-primary transition-all active:bg-primary-hover hover:bg-primary-hover hover:border-primary-hover text-white font-semibold py-2 px-4 rounded-md",
      secondary:
        "bg-white border-2 border-white transition-all active:border-white-hover active:bg-white-hover hover:border-white-hover hover:bg-white-hover text-primary font-semibold py-2 px-4 rounded-md",
      empty: "",
    },
    size: {
      full: "w-full",
      auto: "w-auto",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "auto",
  },
});

type Props = DetailedHTMLProps<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  HTMLAnchorElement
> &
  LinkProps &
  VariantProps<typeof link> & {
    children: ReactNode;
  };

export default function CustomLink({
  children,
  variant,
  size,
  prefetch = false,
  scroll = true,
  className,
  ...props
}: Props) {
  return (
    <Link
      {...props}
      prefetch={prefetch}
      scroll={scroll}
      className={cn(link({ variant, size, className }))}
    >
      {children}
    </Link>
  );
}
