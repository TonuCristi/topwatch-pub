"use client";

import { usePathname } from "next/navigation";

import Icon from "@/components/common/Icon";
import CustomLink from "@/components/common/CustomLink";

import { cn } from "@/lib/utils/cn";

type CartBreadcrumpLink = {
  href: "cart" | "review-order";
  label: string;
};

const links: CartBreadcrumpLink[] = [
  {
    href: "cart",
    label: "Coș",
  },
  {
    href: "review-order",
    label: "Finalizare comandă",
  },
];

export default function CartBreadcrump() {
  const pathname = usePathname();

  const pathnameIndex = links.findIndex(
    (link) => link.href === pathname.replace("/", ""),
  );

  if (pathname.includes("order")) {
    return null;
  }

  return (
    <nav className="flex items-center gap-2 font-semibold px-4 sm:px-8 2xl:px-0">
      {links.map((link, i) => (
        <div key={link.href} className="flex items-center gap-2">
          {i > 0 && <Icon name="right" />}
          <CustomLink
            href={`/${link.href}`}
            variant="empty"
            className={cn(
              "text-xs text-gray-400",
              i <= pathnameIndex && "text-primary",
            )}
          >
            {link.label}
          </CustomLink>
        </div>
      ))}
    </nav>
  );
}
