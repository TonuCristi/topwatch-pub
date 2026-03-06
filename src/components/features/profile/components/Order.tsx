import CustomLink from "@/components/common/CustomLink";
import Icon from "@/components/common/Icon";
import OrderStatusMessage from "./OrderStatusMessage";
import OrderStatusIcon from "./OrderStatusIcon";

import { OrderListItem } from "@/lib/types/order";
import { formatPrice } from "@/lib/utils/formatPrice";

type Props = {
  order: OrderListItem;
};

export default function Order({ order }: Props) {
  const { totalAmount, status, totalQuantity, orderNumber, createdAt } = order;

  const time = new Date(createdAt).toTimeString().split(" ")[0];

  const date = new Date(createdAt).toLocaleDateString();

  return (
    <CustomLink
      href={`/order/${orderNumber}`}
      variant="empty"
      className="flex items-top gap-4 py-4 px-4 xl:px-8 active:bg-zinc-200/70 hover:bg-zinc-200/70 transition-all"
    >
      <div className="text-4xl rounded-full w-15 h-15 hidden sm:flex items-center justify-center shrink-0 text-white bg-section-gradient">
        <OrderStatusIcon status={status} />
      </div>

      <div className="flex flex-col w-full">
        <div className="flex justify-between gap-4 mb-2">
          <OrderStatusMessage status={status} />

          <span className="flex items-center gap-1 underline">
            <span className="text-xs text-nowrap hidden xxs:block">
              Vezi mai mult
            </span>
            <span className="w-7 h-7 xxs:w-auto xxs:h-auto bg-primary xxs:bg-transparent text-white xxs:text-primary flex items-center justify-center xxs:inline-block rounded-full xxs:rounded-none">
              <Icon name="arrowRight" />
            </span>
          </span>
        </div>

        <div className="flex justify-between sm:items-center flex-col sm:flex-row gap-2 sm:gap-4 mb-4">
          <span className="font-medium text-nowrap sm:text-lg">
            Comanda #{orderNumber}
          </span>
          <span className="text-primary font-semibold flex items-center gap-1 sm:text-lg">
            <span>Total:</span>
            <span className="text-nowrap">{formatPrice(totalAmount)}</span>
          </span>
        </div>

        <div className="flex items-center justify-between gap-4">
          <span className="text-zinc-400 items-center gap-1 hidden xxxs:flex">
            <Icon name="archive" />
            <span>
              {totalQuantity > 1
                ? `${totalQuantity} bucăți`
                : `${totalQuantity} bucată`}
            </span>
          </span>
          <span className="text-zinc-400 flex items-center gap-1">
            <Icon name="clock" />
            <span>{time}</span>
          </span>
          <span className="text-zinc-400 flex items-center gap-1">
            <Icon name="calendar" />
            <span>{date}</span>
          </span>
        </div>
      </div>
    </CustomLink>
  );
}
