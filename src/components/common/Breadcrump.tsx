"use client";

import { usePathname } from "next/navigation";

import Icon from "./Icon";
import CustomLink from "./CustomLink";

import { cn } from "@/lib/utils/cn";

type Props = {
  lastPage?: { label: string; pathname: string };
};

export default function Breadcrump({ lastPage }: Props) {
  const pathname = usePathname();

  const pathnames = pathname.split("/").filter((pn) => pn !== "");

  const currentPathname = pathnames[pathnames.length - 1];

  const pathnamesLabels: Record<string, string> = {
    products: "Produse",
    favorites: "Favorite",
    profile: "Profil",
    "privacy-policy": "Politica de confidențialitate",
    "terms-conditions": "Condiții comerciale",
    about: "Despre noi",
    admin: "Admin",
    orders: "Comenzi",
    reviews: "Recenzii",
    users: "Utilizatori",
    roles: "Roluri",
    promocodes: "Coduri promoționale",
  };

  const pathnamesList = pathnames
    .map((pathname, i, list) =>
      lastPage && pathname === currentPathname
        ? {
            ...lastPage,
            href: `${!!(i > 0) ? `${list[i - 1]}/` : ""}${lastPage.pathname}`,
          }
        : {
            label: pathnamesLabels[pathname],
            pathname,
            href: `${!!(i > 0) ? `${list[i - 1]}/` : ""}${pathname}`,
          },
    )
    .filter((pathnameItem) => pathnameItem.label);

  return (
    <nav className="flex items-center gap-2 font-semibold">
      <CustomLink href="/" variant="empty" className="text-xs text-gray-400">
        Acasă
      </CustomLink>
      {pathnamesList.map((pathname) => (
        <div key={pathname.href} className="flex items-center gap-2">
          <span className="*:stroke-3">
            <Icon name="right" />
          </span>
          <CustomLink
            variant="empty"
            href={`/${pathname.href}`}
            className={cn(
              "text-xs text-gray-400",
              pathname.pathname === currentPathname &&
                "text-primary pointer-events-none",
            )}
          >
            {pathname.label}
          </CustomLink>
        </div>
      ))}
    </nav>
  );
}
