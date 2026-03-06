"use client";

import { useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import Icon from "@/components/common/Icon";
import PaginationPageButton from "./PaginationPageButton";
import PaginationDots from "./PaginationDots";
import PaginationArrowButton from "./PaginationArrowButton";
import Loader from "../Loader";

type Props = {
  pagesCount: number;
};

export default function Pagination({ pagesCount }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [isLoading, startTransition] = useTransition();

  const queryPage = Number(searchParams.get("page"));

  const currentPage =
    !Number.isInteger(queryPage) || !searchParams.get("page") ? 1 : queryPage;

  function generatePages() {
    if (pagesCount < 7) {
      return Array.from({ length: pagesCount }, (_, i) => i + 1);
    }

    const leftSidePages = Array.from({ length: 4 }, (_, i) => i + 1);

    if (currentPage < leftSidePages.length) {
      return leftSidePages;
    }

    if (currentPage >= 4 && currentPage <= pagesCount - 3) {
      return Array.from({ length: 3 }, (_, i) => i - 1 + currentPage);
    }

    return Array.from({ length: 4 }, (_, i) => pagesCount - i).reverse();
  }

  const pages = generatePages();

  function handlePageChange(page: number) {
    const params = new URLSearchParams(searchParams);

    params.set("page", `${page}`);

    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`);
    });
  }

  function handlePrevPage(page: number) {
    if (currentPage > 1) {
      handlePageChange(page);
    }
  }

  function handleNextPage(page: number) {
    if (currentPage < pagesCount) {
      handlePageChange(page);
    }
  }

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-2 bg-zinc-200 p-2 rounded-3xl">
        <PaginationArrowButton
          limit={1}
          currentPage={currentPage}
          name="Prev"
          onPageChange={() => handlePrevPage(currentPage - 1)}
        >
          <Icon name="arrowLeft" />
        </PaginationArrowButton>

        <div className="font-semibold flex items-center">
          {pagesCount < 7 &&
            pages.map((page) => (
              <PaginationPageButton
                key={page}
                page={page}
                currentPage={currentPage}
                onPageChange={handlePageChange}
              />
            ))}

          {pagesCount >= 7 && (
            <>
              {currentPage >= 4 && (
                <>
                  <PaginationPageButton
                    page={1}
                    currentPage={currentPage}
                    onPageChange={handlePageChange}
                  />
                  <PaginationDots />
                </>
              )}

              {currentPage < pages.length &&
                pages.map((page) => (
                  <PaginationPageButton
                    key={page}
                    page={page}
                    currentPage={currentPage}
                    onPageChange={handlePageChange}
                  />
                ))}

              {currentPage >= 4 &&
                currentPage <= pagesCount - 4 &&
                pages.map((page) => (
                  <PaginationPageButton
                    key={page}
                    page={page}
                    currentPage={currentPage}
                    onPageChange={handlePageChange}
                  />
                ))}

              {currentPage > pagesCount - 4 &&
                pages.map((page) => (
                  <PaginationPageButton
                    key={page}
                    page={page}
                    currentPage={currentPage}
                    onPageChange={handlePageChange}
                  />
                ))}

              {currentPage <= pagesCount - 3 && (
                <>
                  <PaginationDots />
                  <PaginationPageButton
                    page={pagesCount}
                    currentPage={currentPage}
                    onPageChange={handlePageChange}
                  />
                </>
              )}
            </>
          )}
        </div>

        <PaginationArrowButton
          limit={pagesCount}
          currentPage={currentPage}
          name="Next"
          onPageChange={() => handleNextPage(currentPage + 1)}
        >
          <Icon name="arrowRight" />
        </PaginationArrowButton>
      </div>
      {isLoading && <Loader variant="small" />}
    </div>
  );
}
