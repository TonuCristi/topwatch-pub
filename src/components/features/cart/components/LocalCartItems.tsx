import LocalCartItemProduct from "./LocalCartItemProduct";

import { CartItem } from "@/lib/types/cart";

type Props = {
  cartItems: CartItem[];
};

export default function LocalCartItems({ cartItems }: Props) {
  return (
    <ul className="border-2 border-zinc-300 rounded-md px-4 pt-4 flex flex-col gap-4 divide-y-2 divide-zinc-300">
      {cartItems.map((cartItem) => (
        <li key={cartItem.id} className="pb-4">
          <LocalCartItemProduct cartItem={cartItem} />
        </li>
      ))}
    </ul>
  );
}
