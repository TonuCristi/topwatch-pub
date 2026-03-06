"use client";

import { use } from "react";

import ReviewOrderForm from "./ReviewOrderForm";

import { CartContext } from "@/contexts/CartContext";

export default function ReviewOrderClient() {
  const { localCartItems, subtotal, total } = use(CartContext);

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
        cartItems={localCartItems}
        subtotal={subtotal}
        total={total}
      />
    </div>
  );
}
