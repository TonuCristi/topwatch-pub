import CartClient from "@/components/features/cart/components/CartClient";
import CartServer from "@/components/features/cart/components/CartServer";

import { getSession } from "@/lib/actions/user/session";

export const metadata = {
  title: "Coșul meu - TopWatch.md",
  description: "Vezi produsele adăugate în coș și finalizează comanda.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function CartPage() {
  const session = await getSession();

  if (session) return <CartServer />;

  return <CartClient />;
}
