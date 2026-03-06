import { DetailedHTMLProps, LabelHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

type Props = DetailedHTMLProps<
  LabelHTMLAttributes<HTMLLabelElement>,
  HTMLLabelElement
> & {
  children: ReactNode;
};

export default function Label({ htmlFor, className, children }: Props) {
  return (
    <label htmlFor={htmlFor} className={cn("font-semibold", className)}>
      {children}
    </label>
  );
}
