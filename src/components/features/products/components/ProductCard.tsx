"use client";

import { cva, VariantProps } from "class-variance-authority";

import CustomLink from "@/components/common/CustomLink";
import Icon from "@/components/common/Icon";
import Image from "next/image";
import AddProductToCartButton from "../../product/components/AddItemToCartButton";
import ToggleFavoriteButton from "../../product/components/ToggleFavoriteButton";

import { Product } from "@/lib/types/product";
import { formatPrice } from "@/lib/utils/formatPrice";
import { cn } from "@/lib/utils/cn";

const productCard = cva([], {
  variants: {
    size: {
      fixed: "w-64",
      auto: "w-auto",
    },
  },
  defaultVariants: {
    size: "fixed",
  },
});

type Props = VariantProps<typeof productCard> & {
  product: Product;
};

export default function ProductCard({ size, product }: Props) {
  const { id, brand, code, slug, price, images, reviewsCount, rating } =
    product;

  const stars = Array.from({ length: 5 }, (_, i) => i + 1);

  return (
    <CustomLink
      variant="empty"
      href={`/products/${slug}`}
      className={cn(
        "flex flex-col gap-1 xxs:gap-2 p-2 sm:p-4 rounded-md overflow-hidden border border-zinc-300 bg-white shadow-zinc-400 h-full",
        productCard({ size }),
      )}
    >
      <div className="relative p-2 bg-zinc-200/50 rounded-md shrink-0 w-full mb-2 flex items-center justify-center">
        <div className="absolute top-2 right-2">
          <ToggleFavoriteButton variant="card" product={product} />
        </div>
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
        <h3 className="font-bold text-sm xxs:text-lg xs:text-xl text-wrap">
          {brand}
        </h3>
        <p className="text-zinc-400 mb-2 xxs:mb-4 text-wrap overflow-hidden">
          {code}
        </p>
        <div className="flex xxs:items-center justify-between flex-col xxs:flex-row gap-1 xxs:gap-2 mb-2 mt-auto">
          <p className="text-success text-xs xxs:test-sm flex items-center gap-1">
            <Icon name="box" />
            <span>În stoc</span>
          </p>
          <div className="flex items-center gap-2">
            <div className="text-sm xs:text-lg flex items-center text-yellow-500">
              {stars.map((star) => (
                <span key={star}>
                  {star <= rating ? (
                    <Icon name="filledStar" />
                  ) : (
                    <Icon name="emptyStar" />
                  )}
                </span>
              ))}
            </div>
            <span className="font-medium">({reviewsCount})</span>
          </div>
        </div>
      </div>

      <p className="block xs:hidden text-lg xxs:text-xl font-bold">
        {formatPrice(price)}
      </p>

      <AddProductToCartButton
        size="auto"
        variant="card"
        product={{ id, brand, code, slug, price, image: images[0] }}
      >
        <p className="text-lg sm:text-xl font-bold text-white hidden xs:block">
          {formatPrice(price)}
        </p>

        <div className="rounded-full text-lg p-2 *:stroke-3 bg-white text-primary border-white hidden xs:block">
          <Icon name="cart" />
        </div>

        <span className="xs:hidden text-white font-semibold">
          Adaugă în coș
        </span>
      </AddProductToCartButton>
    </CustomLink>
  );
}
