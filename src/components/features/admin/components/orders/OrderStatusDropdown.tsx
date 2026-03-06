"use client";

import { Activity, useState } from "react";

import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";

import { useClickOutside } from "@/hooks/useClickOutside";
import { OrderStatus } from "@/lib/types/order";
import { cn } from "@/lib/utils/cn";
import { useUpdateOrderStatus } from "../../hooks/useUpdateOrderStatus";

type OrderStatusData = {
  name: OrderStatus;
  message: string;
  bgColor: string;
  color: string;
};

const orderStatusesData: OrderStatusData[] = [
  {
    name: "pending",
    message: "Comanda a fost înregistrată",
    bgColor: "bg-orange-100",
    color: "text-orange-500",
  },
  {
    name: "processing",
    message: "Comanda în procesare",
    bgColor: "bg-yellow-100",
    color: "text-yellow-500",
  },
  {
    name: "shipped",
    message: "În proces de livrare",
    bgColor: "bg-blue-100",
    color: "text-blue-500",
  },
  {
    name: "delivered",
    message: "Comanda a fost livrată",
    bgColor: "bg-green-100",
    color: "text-green-600",
  },
  {
    name: "cancelled",
    message: "Comanda a fost anulată",
    bgColor: "bg-red-100",
    color: "text-red-500",
  },
];

type Props = {
  status: OrderStatus;
  orderNumber: string;
};

export default function OrderStatusDropdown({ status, orderNumber }: Props) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const containerRef = useClickOutside(() => setIsOpen(false));
  const [selectedStatus, setSelectedStatus] = useState<OrderStatusData>(() => {
    const foundOrderStatus = orderStatusesData.find(
      (orderStatus) => orderStatus.name === status,
    );
    return foundOrderStatus ? foundOrderStatus : orderStatusesData[0];
  });

  const { isLoading, updateStatus } = useUpdateOrderStatus();

  function handleSelectStatus(orderStatusData: OrderStatusData) {
    setSelectedStatus(orderStatusData);
    setIsOpen(false);
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-2 border-zinc-300 rounded-md p-4">
      <div className="relative">
        <Button
          variant="empty"
          onClick={() => setIsOpen((prev) => !prev)}
          className={cn(
            "flex items-center justify-between gap-2 p-2 xs:px-4 border-2 rounded-md",
            selectedStatus.bgColor,
            selectedStatus.color,
          )}
        >
          <span className="text-ellipsis overflow-hidden">
            {selectedStatus.message}
          </span>
          <span className="*:stroke-3">
            <Icon name={isOpen ? "arrowUp" : "arrowDown"} />
          </span>
        </Button>

        <Activity mode={isOpen ? "visible" : "hidden"}>
          <div
            ref={containerRef}
            className="absolute top-full right-0 mt-2 z-50 w-full"
          >
            <ul className="rounded-md bg-white text-primary overflow-hidden w-full shadow-xl p-4 flex flex-col gap-2">
              {orderStatusesData.map((orderStatusData) => {
                const { name, message, bgColor, color } = orderStatusData;

                return (
                  <li
                    key={name}
                    className={cn(
                      "p-2 xs:px-4 cursor-pointer rounded-md",
                      bgColor,
                      color,
                    )}
                    onClick={() => handleSelectStatus(orderStatusData)}
                  >
                    {message}
                  </li>
                );
              })}
            </ul>
          </div>
        </Activity>
      </div>
      <Button
        disabled={isLoading}
        onClick={() => updateStatus(orderNumber, selectedStatus.name)}
        className="p-2 xs:px-4"
      >
        Salvează
      </Button>
    </div>
  );
}
