import Image from "next/image";
import CustomLink from "@/components/common/CustomLink";

import { CartItem } from "@/lib/types/cart";
import { formatPrice } from "@/lib/utils/formatPrice";

type Props = {
  cartItem: CartItem;
};

export default function ReviewOrderProduct({ cartItem }: Props) {
  const { brand, code, slug, image, price, quantity } = cartItem;

  return (
    <CustomLink
      href={`/products/${slug}`}
      variant="empty"
      className="flex xs:items-center lg:items-stretch gap-4"
    >
      <div className="relative bg-zinc-200/50 rounded-md shrink-0 w-24 h-24">
        <Image
          src={image}
          loading="eager"
          alt={`${brand} ${code}`}
          fill
          unoptimized
          className="p-1 object-contain"
        />
        <div className="absolute top-1 right-1 font-bold w-5 h-5 bg-error flex items-center justify-center text-white rounded-full font-xs">
          {quantity}
        </div>
      </div>

      <div className="flex flex-col items-start xs:items-center xs:justify-between lg:items-start xs:flex-row lg:flex-col gap-4 w-full">
        <div className="flex flex-col gap-1 col-span-2 md:col-span-1">
          <h3 className="font-bold text-xl">{brand}</h3>
          <p className="font-medium text-zinc-400">{code}</p>
        </div>

        <p className="text-xl font-bold text-nowrap mt-auto xs:mt-0 lg:mt-auto">
          {formatPrice(price)}
        </p>
      </div>
    </CustomLink>
  );
}
