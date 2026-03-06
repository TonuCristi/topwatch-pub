import { useTransition } from "react";
import toast from "react-hot-toast";

import { OrderStatus } from "@/lib/types/order";
import { updateOrderStatus } from "@/lib/actions/admin/updateOrderStatus";

export function useUpdateOrderStatus() {
  const [isLoading, startTransition] = useTransition();

  function updateStatus(orderNumber: string, status: OrderStatus) {
    startTransition(async () => {
      try {
        const { message, error } = await updateOrderStatus(orderNumber, status);

        if (error) throw new Error(error);

        toast.success(message);
      } catch (error) {
        if (error instanceof Error) {
          toast.error(error.message);
        }
      }
    });
  }

  return { isLoading, updateStatus };
}
