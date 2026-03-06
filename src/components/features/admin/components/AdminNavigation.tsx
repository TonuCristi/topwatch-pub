"use client";

import { ReactNode } from "react";
import { usePathname } from "next/navigation";

import CustomLink from "@/components/common/CustomLink";
import Icon from "@/components/common/Icon";

import { cn } from "@/lib/utils/cn";

export type AdminLinkHref =
  | "admin"
  | "orders"
  | "products"
  | "reviews"
  | "users"
  | "roles"
  | "promocodes";

type AdminLink = {
  href: AdminLinkHref;
  label: string;
  icon: ReactNode;
  roles: ("admin" | "editor" | "user")[];
};

const links: AdminLink[] = [
  {
    href: "admin",
    label: "Tablou de bord",
    icon: <Icon name="chart" />,
    roles: ["admin"],
  },
  {
    href: "orders",
    label: "Comenzi",
    icon: <Icon name="box" />,
    roles: ["admin"],
  },
  {
    href: "products",
    label: "Produse",
    icon: <Icon name="bag" />,
    roles: ["admin", "editor"],
  },
  {
    href: "reviews",
    label: "Recenzii",
    icon: <Icon name="emptyStar" />,
    roles: ["admin", "editor"],
  },
  {
    href: "users",
    label: "Utilizatori",
    icon: <Icon name="users" />,
    roles: ["admin"],
  },
  // {
  //   href: "roles",
  //   label: "Roluri",
  //   icon: <Icon name="shield" />,
  // },
  // {
  //   href: "promocodes",
  //   label: "Coduri promoționale",
  //   icon: <Icon name="ticket" />,
  // },
];

type Props = {
  userRole: "admin" | "editor" | "user";
};

export default function AdminNavigation({ userRole }: Props) {
  const pathname = usePathname();

  const activeHref = pathname.split("/").reverse()[0];

  return (
    <ul className="flex flex-col gap-2">
      {links.map(({ label, href, icon, roles }) =>
        roles.includes(userRole) ? (
          <li key={label}>
            <CustomLink
              size="full"
              variant="secondary"
              href={`/admin/${href === "admin" ? "" : href}`}
              className={cn(
                "p-2 flex items-center gap-2 font-bold bg-zinc-200 border-2 border-zinc-200 active:border-primary active:bg-primary active:text-white hover:border-primary hover:bg-primary hover:text-white",
                (activeHref === href || (!href && activeHref === "admin")) &&
                  "border-primary bg-primary text-white hover:border-primary hover:bg-primary hover:text-white",
              )}
            >
              <span className="text-lg">{icon}</span>
              <span>{label}</span>
            </CustomLink>
          </li>
        ) : null,
      )}
    </ul>
  );
}
