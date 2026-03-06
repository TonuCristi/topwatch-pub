import { ReactNode } from "react";

import Button from "../Button";

type Props = {
  children: ReactNode;
  limit: number;
  currentPage: number;
  name: string;
  onPageChange: () => void;
};

export default function PaginationArrowButton({
  children,
  limit,
  currentPage,
  name,
  onPageChange,
}: Props) {
  return (
    <Button
      variant="empty"
      aria-label={name}
      disabled={limit === currentPage}
      onClick={onPageChange}
      className="border-2 border-primary flex items-center justify-center w-7 h-7 rounded-full *:stroke-3"
    >
      {children}
    </Button>
  );
}
