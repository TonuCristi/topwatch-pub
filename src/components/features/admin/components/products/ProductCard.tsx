import Image from "next/image";
import CustomLink from "@/components/common/CustomLink";
import Icon from "@/components/common/Icon";

import { formatPrice } from "@/lib/utils/formatPrice";
import { Product } from "@/lib/types/product";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const { id, brand, code, slug, price, images } = product;

  return (
    <CustomLink
      variant="empty"
      href={`/products/${slug}`}
      className="flex flex-col gap-1 xxs:gap-2 p-2 sm:p-4 rounded-md overflow-hidden border border-zinc-300 bg-white shadow-zinc-400 h-full"
    >
      <div className="relative p-2 bg-zinc-200/50 rounded-md shrink-0 w-full mb-2 flex items-center justify-center">
        <Image
          src={images[0]}
          loading="eager"
          alt={`${brand} ${code}`}
          width="200"
          height="200"
          unoptimized
          className="aspect-square object-cover"
        />
      </div>

      <div className="flex flex-col gap-1 mb-2 xxs:mb-0 h-full">
        <h3 className="font-bold text-wrap">{brand}</h3>
        <p className="text-zinc-400 mb-2 xxs:mb-4 text-wrap overflow-hidden">
          {code}
        </p>
        <div className="flex xxs:items-center justify-between flex-col xxs:flex-row gap-1 xxs:gap-2 mb-2 mt-auto">
          <p className="text-success text-xs xxs:test-sm flex items-center gap-1">
            <Icon name="box" />
            <span>În stoc</span>
          </p>
        </div>
      </div>

      <p className="font-bold">{formatPrice(price)}</p>
    </CustomLink>
  );
}
