import Button from "../Button";

import { cn } from "@/lib/utils/cn";

type Props = {
  page: number;
  currentPage: number;
  onPageChange: (page: number) => void;
};

export default function PaginationPageButton({
  page,
  currentPage,
  onPageChange,
}: Props) {
  return (
    <Button
      variant="empty"
      disabled={page === currentPage}
      onClick={() => onPageChange(page)}
      className={cn(
        "w-7 h-7 flex items-center justify-center rounded-full",
        page === currentPage && "bg-primary text-white",
      )}
    >
      {page}
    </Button>
  );
}
