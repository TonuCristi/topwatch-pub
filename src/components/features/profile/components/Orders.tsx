import CustomLink from "@/components/common/CustomLink";
import Order from "./Order";
import Icon from "@/components/common/Icon";

import { OrderListItem } from "@/lib/types/order";

type Props = {
  orders: OrderListItem[];
};

export default function Orders({ orders }: Props) {
  return (
    <div className="border-2 border-primary rounded-md pt-4 xl:pt-8 overflow-hidden">
      <h2 className="text-xl font-semibold mb-4 pb-2 border-b-2 border-zinc-300 mx-4 xl:mx-8">
        Comenzile mele
      </h2>
      {!orders.length && (
        <div className="px-8 pb-8 flex flex-col items-center">
          <span className="text-5xl rounded-full w-20 h-20 flex items-center justify-center shrink-0 text-white bg-section-gradient mb-4">
            <Icon name="box" />
          </span>

          <h3 className="text-xl font-semibold text-center mb-4">
            Prima ta comandă începe aici
          </h3>

          <p className="font-medium text-zinc-400 text-center mb-8">
            Explorează colecția noastră și descoperă modelul care ți se
            potrivește.
          </p>

          <CustomLink
            size="auto"
            href="/products"
            className="flex items-center gap-1 font-bold text-center mb-8"
          >
            <span> Descoperă colecția</span>
            <span className="text-lg">
              <Icon name="arrowRight" />
            </span>
          </CustomLink>
        </div>
      )}
      {!!orders.length && (
        <ul className="flex flex-col divide-y-2 divide-zinc-300">
          {orders.map((order) => (
            <li key={order.id}>
              <Order order={order} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
