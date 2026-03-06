import { getCartItems } from "@/lib/actions/cart/getCartItems";

import CartItems from "./CartItems";
import OrderSummary from "./OrderSummary";
import CustomLink from "@/components/common/CustomLink";
import Icon from "@/components/common/Icon";

export default async function CartServer() {
  const { cartItems, subtotal, total, error } = await getCartItems();

  if (error) {
    return <div className="min-h-dvh">{error}</div>;
  }

  return (
    <div className="min-h-dvh flex flex-col py-4 px-4 sm:px-8 2xl:px-0">
      <h1 className="font-bold text-xl sm:text-2xl mb-2">Coșul tău</h1>

      {!cartItems.length ? (
        <div className="px-8 pb-8 flex flex-col items-center">
          <span className="text-5xl rounded-full w-20 h-20 flex items-center justify-center shrink-0 text-white bg-section-gradient mb-4">
            <Icon name="box" />
          </span>

          <h3 className="text-xl font-semibold text-center mb-4">
            Prima ta comandă începe aici
          </h3>

          <p className="font-medium text-zinc-400 text-center mb-8">
            Explorează colecția noastră și descoperă modelul care ți se
            potrivește.
          </p>

          <CustomLink
            size="auto"
            href="/products"
            className="flex items-center gap-1 font-bold text-center mb-8"
          >
            <span> Descoperă colecția</span>
            <span className="text-lg">
              <Icon name="arrowRight" />
            </span>
          </CustomLink>
        </div>
      ) : (
        <p className="font-medium text-gray-400 mb-4">
          Verifică produsele înainte de finalizarea comenzii.
        </p>
      )}

      {!!cartItems.length && (
        <div className="grid grid-cols-1 lg:grid-cols-[70fr_30fr] gap-4">
          <div className="h-min">
            <CartItems cartItems={cartItems} />
          </div>
          <OrderSummary subtotal={subtotal} total={total} />
        </div>
      )}
    </div>
  );
}
