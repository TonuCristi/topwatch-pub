import PlaceOrderButton from "./PlaceOrderButton";
import ReviewOrderProduct from "./ReviewOrderProduct";

import { CartItem } from "@/lib/types/cart";
import { formatPrice } from "@/lib/utils/formatPrice";

type Props = {
  cartItems: CartItem[];
  subtotal: number;
  total: number;
  isOrderLoading: boolean;
};

export default function OrderReview({
  cartItems,
  subtotal,
  total,
  isOrderLoading,
}: Props) {
  return (
    <div className="px-4 sm:px-8 lg:pl-0 2xl:pr-0 h-full">
      <div className="lg:border-2 lg:border-zinc-300 lg:rounded-md lg:p-4">
        <ul className="lg:h-72 lg:overflow-y-auto overflow-x-hidden flex flex-col gap-4 divide-y-2 divide-zinc-300 mb-4 scrollbar">
          {cartItems.map((cartItem) => (
            <li key={cartItem.id} className="pb-4">
              <ReviewOrderProduct cartItem={cartItem} />
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2 font-medium text-gray-400 border-b-2 border-zinc-300 pb-4">
            <p className="flex items-center justify-between gap-2">
              <span>Subtotal</span>
              <span className="text-primary font-semibold">
                {formatPrice(subtotal)}
              </span>
            </p>
            <p className="flex items-center justify-between gap-2">
              <span>Reducere</span>
              <span className="text-primary font-semibold">0 lei</span>
            </p>
            <p className="flex items-center justify-between gap-2">
              <span>Livrare</span>
              <span className="text-success font-semibold">gratuit</span>
            </p>
          </div>

          <p className="flex items-center justify-between gap-2">
            <span className="text-lg font-bold">Total</span>
            <span className="text-primary font-bold text-2xl">
              {formatPrice(total)}
            </span>
          </p>

          <PlaceOrderButton isOrderLoading={isOrderLoading} />
        </div>
      </div>
    </div>
  );
}
