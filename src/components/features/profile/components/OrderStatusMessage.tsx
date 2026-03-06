import { OrderStatus } from "@/lib/types/order";
import { cn } from "@/lib/utils/cn";

type Props = {
  status: OrderStatus;
};

export default function OrderStatusMessage({ status }: Props) {
  const orderStatus: Record<
    OrderStatus,
    { message: string; bgColor: string; color: string }
  > = {
    pending: {
      message: "Comanda a fost înregistrată",
      bgColor: "bg-orange-100",
      color: "text-orange-500",
    },
    processing: {
      message: "Comanda în procesare",
      bgColor: "bg-yellow-100",
      color: "text-yellow-500",
    },
    shipped: {
      message: "În proces de livrare",
      bgColor: "bg-blue-100",
      color: "text-blue-500",
    },
    delivered: {
      message: "Comanda a fost livrată",
      bgColor: "bg-green-100",
      color: "text-green-600",
    },
    cancelled: {
      message: "Comanda a fost anulată",
      bgColor: "bg-red-100",
      color: "text-red-500",
    },
  };

  return (
    <span
      className={cn(
        "bg-orange-100 text-orange-500 px-3 py-1 rounded-2xl font-medium text-nowrap self-start text-xs",
        orderStatus[status].bgColor,
        orderStatus[status].color,
      )}
    >
      {orderStatus[status].message}
    </span>
  );
}
