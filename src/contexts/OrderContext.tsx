"use client";

import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useState,
} from "react";

type OrderContext = {
  code: string | null;
  discount: number;
  setCode: Dispatch<SetStateAction<string | null>>;
  setDiscount: Dispatch<SetStateAction<number>>;
};

export const OrderContext = createContext<OrderContext>({
  code: null,
  discount: 0,
  setCode: () => undefined,
  setDiscount: () => undefined,
});

type Props = {
  children: ReactNode;
};

export default function OrderProvider({ children }: Props) {
  const [code, setCode] = useState<string | null>(null);
  const [discount, setDiscount] = useState<number>(0);

  return (
    <OrderContext.Provider value={{ code, discount, setCode, setDiscount }}>
      {children}
    </OrderContext.Provider>
  );
}
