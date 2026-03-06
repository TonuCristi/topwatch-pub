import Image from "next/image";
import CustomLink from "@/components/common/CustomLink";
import DeleteLocalCartItemButton from "./DeleteLocalCartItemButton";
import LocalCartItemQuantity from "./LocalCartItemQuantity";

import { CartItem } from "@/lib/types/cart";
import { formatPrice } from "@/lib/utils/formatPrice";

type Props = {
  cartItem: CartItem;
};

export default function LocalCartItemProduct({ cartItem }: Props) {
  const { id, brand, code, slug, image, price, quantity } = cartItem;

  return (
    <CustomLink
      href={`/products/${slug}`}
      variant="empty"
      className="flex items-center flex-col xxs:flex-row gap-4 md:gap-8"
    >
      <div className="relative bg-zinc-200/50 rounded-md shrink-0 w-full h-96 xxs:w-24 xxs:h-24">
        <Image
          src={image}
          loading="eager"
          alt={`${brand} ${code}`}
          fill
          unoptimized
          className="p-1 object-contain"
        />
      </div>

      <div className="grid xxs:grid-cols-2 md:grid-cols-[40fr_30fr_30fr_min-content] items-center gap-4 md:gap-8 w-full">
        <div className="flex flex-col gap-1 col-span-2 md:col-span-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-bold text-xl text-nowrap">{brand}</h3>
            <div className="flex items-center justify-center w-min md:hidden">
              <DeleteLocalCartItemButton productId={id} />
            </div>
          </div>
          <p className="font-medium text-zinc-400 text-nowrap">{code}</p>
        </div>

        <LocalCartItemQuantity productId={id} quantity={quantity} />

        <p className="text-xl font-bold text-nowrap justify-self-end md:justify-self-start">
          {formatPrice(price)}
        </p>

        <div className="hidden md:flex md:items-center mdjustify-center">
          <DeleteLocalCartItemButton productId={id} />
        </div>
      </div>
    </CustomLink>
  );
}
