import ReviewOrderForm from "./ReviewOrderForm";

import { getCartItems } from "@/lib/actions/cart/getCartItems";

export default async function ReviewOrderServer() {
  const { cartItems, subtotal, total, error } = await getCartItems();

  if (error) {
    return <div className="min-h-dvh">{error}</div>;
  }

  return (
    <div className="flex flex-col">
      <h1 className="font-bold text-xl sm:text-2xl pt-4 px-4 sm:px-8 2xl:px-0 mb-2">
        Finalizare comandă
      </h1>
      <p className="font-medium text-gray-400 mb-8 px-4 sm:px-8 2xl:px-0">
        Introdu corect datele pentru livrare și finalizează comanda în
        siguranță.
      </p>

      <ReviewOrderForm
        cartItems={cartItems}
        subtotal={subtotal}
        total={total}
      />
    </div>
  );
}
