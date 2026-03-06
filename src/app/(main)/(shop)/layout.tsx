import { ReactNode } from "react";

import CartBreadcrump from "@/components/features/cart/components/CartBreadcrump";

import OrderProvider from "@/contexts/OrderContext";

type Props = {
  children: ReactNode;
};

export default function ShopLayout({ children }: Props) {
  return (
    <div className="flex flex-col gap-4 pb-4">
      <CartBreadcrump />
      <OrderProvider>{children}</OrderProvider>
    </div>
  );
}
