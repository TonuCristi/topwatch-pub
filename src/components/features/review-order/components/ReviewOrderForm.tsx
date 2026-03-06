"use client";

import { use } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";

import ContactInfo from "./ContactInfo";
import DeliveryDetails from "./DeliveryDetails";
import OrderReview from "./OrderReview";
import PaymentMethod from "./PaymentMethod";

import { CartItem } from "@/lib/types/cart";
import { orderDetailsSchema } from "@/lib/validators/orderDetails.schema";
import { OrderDetailsForm } from "@/lib/types/reviewOrder";
import { usePlaceOrder } from "../hooks/usePlaceOrder";
import { CartContext } from "@/contexts/CartContext";
import { authClient } from "@/lib/auth/auth-client";

type Props = {
  cartItems: CartItem[];
  subtotal: number;
  total: number;
};

export default function ReviewOrderForm({ cartItems, subtotal, total }: Props) {
  const methods = useForm<OrderDetailsForm>({
    defaultValues: {
      fullName: "",
      email: "",
      phoneNumber: "",
      city: "",
      address: "",
      orderNote: "",
      paymentMethod: "cash",
    },
    mode: "onChange",
    resolver: zodResolver(orderDetailsSchema),
  });

  const { isLoading, placeOrder } = usePlaceOrder();
  const { data: session } = authClient.useSession();
  const { localCartItems } = use(CartContext);

  const onSubmit: SubmitHandler<OrderDetailsForm> = async (data) => {
    const isValid = await methods.trigger();

    if (!isValid) {
      return;
    }

    const cartOrderItems = session ? cartItems : localCartItems;
    placeOrder(cartOrderItems, data);
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className="grid grid-cols-1 lg:grid-cols-[1fr_25rem] gap-8"
      >
        <div className="flex flex-col gap-8">
          <ContactInfo />
          <DeliveryDetails />
          <PaymentMethod />
        </div>
        <OrderReview
          cartItems={cartItems}
          subtotal={subtotal}
          total={total}
          isOrderLoading={isLoading}
        />
      </form>
    </FormProvider>
  );
}
