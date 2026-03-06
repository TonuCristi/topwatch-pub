import { useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function useSearchProductsQuery(pagePath: string) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [isLoading, startTransition] = useTransition();

  function submitSearch(search: string) {
    const params = new URLSearchParams(searchParams);

    const searchValue = search.trim().toLowerCase();

    if (!searchValue) return;

    if (pathname === pagePath) {
      params.delete("page");
    }

    params.set("s", searchValue);

    startTransition(() => {
      if (pathname === pagePath) {
        router.push(`${pathname}?${params.toString()}`);
      } else {
        router.push(`${pagePath}?${params.toString()}`);
      }
    });
  }

  function clearSearch() {
    const params = new URLSearchParams(searchParams);

    if (!params.get("s")) return;

    params.delete("page");
    params.delete("s");

    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`);
    });
  }

  return { isLoading, clearSearch, submitSearch };
}
