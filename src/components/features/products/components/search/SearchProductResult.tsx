import CustomLink from "@/components/common/CustomLink";
import Image from "next/image";

import { SearchProduct } from "@/lib/types/product";
import { formatPrice } from "@/lib/utils/formatPrice";

type Props = {
  product: SearchProduct;
};

export default function SearchProductResult({ product }: Props) {
  const { brand, slug, code, image, price } = product;

  return (
    <CustomLink
      variant="empty"
      href={`/products/${slug}`}
      className="flex gap-2"
    >
      <div className="p-1 bg-zinc-200/50 rounded-md shrink-0">
        <Image
          src={image}
          loading="eager"
          alt={`${product.brand} ${product.code}`}
          width="50"
          height="50"
          unoptimized
          className="aspect-square object-cover"
        />
      </div>

      <div className="flex flex-col gap-1 w-full">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-bold text-nowrap">{brand}</h3>
          <p className="font-bold text-nowrap">{formatPrice(price)}</p>
        </div>

        <p className="font-medium text-zinc-400 text-nowrap">{code}</p>
      </div>
    </CustomLink>
  );
}
