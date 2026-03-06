import { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

type Props = {
  children: ReactNode;
  variant: "success" | "error";
};

export default function Message({ children, variant }: Props) {
  return (
    <p
      className={cn("font-medium text-xs", variant === "error" && "text-error")}
    >
      {children}
    </p>
  );
}
