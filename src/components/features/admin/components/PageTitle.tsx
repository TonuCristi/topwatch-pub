"use client";

import { usePathname } from "next/navigation";

import { AdminLinkHref } from "./AdminNavigation";

const linkTitles: Record<AdminLinkHref, string> = {
  admin: "Tablou de bord",
  orders: "Comenzi",
  products: "Produse",
  reviews: "Recenzii",
  users: "Utilizatori",
  roles: "Roluri",
  promocodes: "Coduri promoționale",
};

export default function PageTitle() {
  const pathname = usePathname();

  const activeHref = pathname.split("/").reverse()[0] as AdminLinkHref;

  return (
    <h1 className="font-bold text-xl sm:text-2xl">{linkTitles[activeHref]}</h1>
  );
}
