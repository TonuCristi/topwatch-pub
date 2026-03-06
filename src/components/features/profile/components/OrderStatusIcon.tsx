import { ReactNode } from "react";

import Icon from "@/components/common/Icon";

import { OrderStatus } from "@/lib/types/order";

type Props = {
  status: OrderStatus;
};

export default function OrderStatusIcon({ status }: Props) {
  const orderIcon: Record<OrderStatus, ReactNode> = {
    pending: <Icon name="boxClosed" />,
    processing: <Icon name="refresh" />,
    shipped: <Icon name="truck" />,
    delivered: <Icon name="boxOpened" />,
    cancelled: <Icon name="xMark" />,
  };

  return orderIcon[status];
}
