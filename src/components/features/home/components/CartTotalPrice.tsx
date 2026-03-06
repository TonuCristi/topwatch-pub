"use client";

import { use } from "react";

import { CartContext } from "@/contexts/CartContext";
import { formatPrice } from "@/lib/utils/formatPrice";

export default function CartTotalPrice() {
  const { total } = use(CartContext);

  return <span className="font-medium text-nowrap">{formatPrice(total)}</span>;
}
