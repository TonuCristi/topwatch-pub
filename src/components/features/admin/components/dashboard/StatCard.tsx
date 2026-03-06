import { ReactNode } from "react";

import CustomLink from "@/components/common/CustomLink";
import Icon from "@/components/common/Icon";

import { formatPrice } from "@/lib/utils/formatPrice";

type Props = {
  name: "sales" | "orders" | "products" | "reviews" | "users";
  title: string;
  value: number;
  pageLink?: string;
};

const statIcons: Record<Props["name"], ReactNode> = {
  sales: <Icon name="chart" />,
  orders: <Icon name="box" />,
  products: <Icon name="bag" />,
  reviews: <Icon name="emptyStar" />,
  users: <Icon name="users" />,
};

export default function StatCard({ name, title, value, pageLink }: Props) {
  return (
    <CustomLink
      variant="empty"
      href={`/admin/${pageLink ? pageLink : ""}`}
      className="p-4 shadow-md shadow-zinc-400 rounded-md active:bg-zinc-200 hover:bg-zinc-200 transition-all"
    >
      <div className="flex items-center justify-between gap-2">
        <p className="mb-2 font-medium text-zinc-400">{title}</p>
        <span className="text-lg">{statIcons[name]}</span>
      </div>
      <p className="text-lg lg:text-xl font-semibold">
        {name === "sales" ? formatPrice(value) : value}
      </p>
    </CustomLink>
  );
}
