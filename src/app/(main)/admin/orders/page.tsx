import Pagination from "@/components/common/pagination/Pagination";
import OrdersFilter from "@/components/features/admin/components/orders/OrdersFilter";
import Order from "@/components/features/profile/components/Order";

import { getOrdersAdmin } from "@/lib/actions/admin/getOrdersAdmin";
import { ORDERS_ADMIN_PER_PAGE } from "@/lib/constants";
import { OrderStatus } from "@/lib/types/order";

export const metadata = {
  title: "Admin comenzi - TopWatch.md",
  description: "Administrare comenzi.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const queryParams = await searchParams;

  const page = queryParams.page;

  function getStatus() {
    const statusParam = queryParams.status as OrderStatus | undefined;

    if (!statusParam) return "pending" as OrderStatus;

    const statuses: OrderStatus[] = [
      "pending",
      "processing",
      "shipped",
      "delivered",
      "cancelled",
    ];

    if (statuses.includes(statusParam)) {
      return statusParam;
    }

    return "pending";
  }

  const status = getStatus();

  const { orders, pagesCount, error } = await getOrdersAdmin(
    page ? Number(page) : 1,
    ORDERS_ADMIN_PER_PAGE,
    status,
  );

  if (error) {
    return <div className="font-medium text-gray-400">{error}</div>;
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="self-start sm:self-end">
        <OrdersFilter status={status} />
      </div>
      {pagesCount ? (
        <ul className="flex flex-col divide-y-2 divide-zinc-300">
          {orders.map((order) => (
            <li key={order.id}>
              <Order order={order} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="font-medium text-gray-400">Nu există comenzi.</p>
      )}
      {pagesCount > 1 && (
        <div className="self-center">
          <Pagination pagesCount={pagesCount} />
        </div>
      )}
    </div>
  );
}
