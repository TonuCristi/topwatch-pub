"use client";

import { usePathname } from "next/navigation";

import UserDropdown from "./UserDropdown";
import Image from "next/image";
import CustomLink from "../CustomLink";
import Icon from "../Icon";
import ActionGuard from "../ActionGuard";
import SearchProducts from "./SearchProducts";
import CartPageLink from "@/components/common/header/CartPageLink";
import FavoritesPageLink from "./FavoritesPageLink";

import { cn } from "@/lib/utils/cn";

export default function Header() {
  const pathname = usePathname();

  const isProductsPage = pathname === "/products";

  const isAdminPage = pathname.includes("/admin");

  return (
    <header
      className={cn(
        "py-4 px-4 sm:px-8 2xl:px-0 grid grid-cols-2 gap-4 items-center",
        !(isProductsPage || isAdminPage) && "lg:grid-cols-[35fr_30fr_35fr]",
      )}
    >
      <CustomLink
        variant="empty"
        href="/"
        prefetch
        className="flex items-center justify-self-start"
      >
        <Image
          src="/images/tw-watch-logo.svg"
          loading="eager"
          alt="Topwatch.md logo"
          width="45"
          height="45"
          unoptimized
          className="w-12 h-auto"
        />
        <Image
          src="/images/tw-logo.svg"
          loading="eager"
          alt="Topwatch.md logo"
          width="50"
          height="50"
          unoptimized
        />
      </CustomLink>

      {!(isProductsPage || isAdminPage) && (
        <div className="row-start-2 col-span-2 lg:col-start-2 lg:col-end-2 lg:row-start-1">
          <SearchProducts />
        </div>
      )}

      <div className="flex items-center gap-4 justify-self-end">
        <FavoritesPageLink />

        <CartPageLink />

        <ActionGuard
          fallback={
            <CustomLink href="/register" className="p-2 sm:px-4">
              <span className="block sm:hidden">
                <Icon name="user" />
              </span>
              <span className="hidden sm:block">Creare cont</span>
            </CustomLink>
          }
        >
          <UserDropdown />
        </ActionGuard>
      </div>
    </header>
  );
}
