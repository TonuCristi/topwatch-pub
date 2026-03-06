import CustomLink from "@/components/common/CustomLink";
import Icon from "@/components/common/Icon";
import OrderStatusDropdown from "@/components/features/admin/components/orders/OrderStatusDropdown";
import OrderItem from "@/components/features/order/components/OrderItem";
import OrderStatusIcon from "@/components/features/profile/components/OrderStatusIcon";
import OrderStatusMessage from "@/components/features/profile/components/OrderStatusMessage";

import { getOrder } from "@/lib/actions/orders/getOrder";
import { getSession } from "@/lib/actions/user/session";
import { formatPrice } from "@/lib/utils/formatPrice";

export const metadata = {
  title: "Comandă - TopWatch.md",
  description: `Detalii comanda.`,
  robots: {
    index: false,
    follow: false,
  },
};

const paymentMethods = {
  cash: "Ramburs",
  card: "Card",
  applePay: "Apple Pay",
} as const;

type Props = {
  params: Promise<{ orderNumber: string }>;
};

export default async function OrderPage({ params }: Props) {
  const { orderNumber: orderNumberParam } = await params;

  const { order, error } = await getOrder(orderNumberParam);

  if (error) {
    return <div className="min-h-dvh">{error}</div>;
  }

  if (!order) {
    return <div className="min-h-dvh">Comanda nu a fost găsită!</div>;
  }

  const session = await getSession();

  const {
    orderNumber,
    status,
    email,
    fullName,
    city,
    address,
    phoneNumber,
    createdAt,
    items,
    totalAmount,
    paymentMethod,
    orderNote,
  } = order;

  const time = new Date(createdAt).toTimeString().split(" ")[0];

  const date = new Date(createdAt).toLocaleDateString();

  return (
    <div className="min-h-dvh px-4 sm:px-8 2xl:px-0">
      <h2 className="text-xl xxs:text-2xl font-semibold mb-4 text-center">
        Îți mulțumim pentru comandă!
      </h2>

      <CustomLink
        href="/products"
        variant="empty"
        className="border-primary border-2 transition text-nowrap font-semibold py-2 px-4 rounded-3xl text-primary hover:bg-white-hover flex items-center gap-2 justify-center w-min mb-4 mx-auto"
      >
        <span className="text-lg">
          <Icon name="arrowLeft" />
        </span>
        <span>Înapoi la cumpărături</span>
      </CustomLink>

      <div className="mx-auto max-w-3xl flex flex-col gap-4">
        {session?.user.role === "admin" && (
          <OrderStatusDropdown status={status} orderNumber={orderNumber} />
        )}
        <div className="border-2 border-zinc-300 rounded-md p-4 flex flex-col gap-8">
          <div className="flex flex-col xs:flex-row gap-4">
            <div className="flex gap-2 w-full">
              <div className="text-4xl rounded-full w-15 h-15 flex items-center justify-center shrink-0 text-white bg-section-gradient">
                <OrderStatusIcon status={status} />
              </div>
              <div className="w-full flex justify-between gap-4">
                <div className="flex flex-col justify-between gap-2">
                  <OrderStatusMessage status={status} />
                  <h1 className="font-medium text-lg">#{orderNumber}</h1>
                </div>
                <div className="font-medium hidden xs:block">
                  <div className="">Dată</div>
                  <span className="text-zinc-400">
                    {date} - {time}
                  </span>
                </div>
              </div>
            </div>
            <div className="font-medium block xs:hidden">
              <div className="">Dată</div>
              <span className="text-zinc-400 text-nowrap">
                {date} - {time}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-semibold border-b-2 pb-2 border-zinc-300">
              Detalii comandă
            </h2>
            <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 gap-4">
              <div className="">
                <div className="font-medium">Email</div>
                <div className="text-zinc-400">{email}</div>
              </div>
              <div className="">
                <div className="font-medium">Nume complet</div>
                <div className="text-zinc-400">{fullName}</div>
              </div>
              <div className="">
                <div className="font-medium">Număr de telefon</div>
                <div className="text-zinc-400">0{phoneNumber}</div>
              </div>
              <div className="">
                <div className="font-medium">Oraș</div>
                <div className="text-zinc-400">{city}</div>
              </div>
              <div className="">
                <div className="font-medium">Adresă</div>
                <div className="text-zinc-400">{address}</div>
              </div>
              <div className="">
                <div className="font-medium">Metoda de plată</div>
                <div className="text-zinc-400">
                  {paymentMethods[paymentMethod]}
                </div>
              </div>
              <div className="xs:col-span-2 md:col-span-3">
                <div className="font-medium">Instrucțiuni pentru livrare</div>
                <div className="text-zinc-400">{orderNote}</div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 border-b-2 border-zinc-300">
            <h2 className="text-lg font-semibold border-b-2 pb-2 border-zinc-300">
              Produse comandate
            </h2>
            <ul className="flex flex-col gap-4 divide-y-2 divide-zinc-300">
              {items.map((item) => (
                <li key={item.id} className="pb-4">
                  <OrderItem orderItem={item} />
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4 pb-4">
            <div className="flex flex-col gap-2 font-medium text-gray-400 border-b-2 border-zinc-300 pb-4 mb-4">
              <p className="flex items-center justify-between gap-2">
                <span>Subtotal</span>
                <span className="text-primary font-semibold">
                  {formatPrice(totalAmount)}
                </span>
              </p>
              <p className="flex items-center justify-between gap-2">
                <span>Reducere</span>
                <span className="text-primary font-semibold">0 lei</span>
              </p>
              <p className="flex items-center justify-between gap-2">
                <span>Livrare</span>
                <span className="text-success font-semibold">gratuit</span>
              </p>
            </div>

            <p className="flex items-center justify-between gap-2">
              <span className="text-2xl font-bold">Total</span>
              <span className="font-bold text-2xl">
                {formatPrice(totalAmount)}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
