import Icon from "@/components/common/Icon";
import Image from "next/image";
import CustomLink from "@/components/common/CustomLink";
import AddItemToCartButton from "../../product/components/AddItemToCartButton";
import DeleteFavoriteItemButton from "./DeleteFavoriteItemButton";

import { FavoriteItem } from "@/lib/types/favorite";
import { formatPrice } from "@/lib/utils/formatPrice";

type Props = {
  favoriteItem: FavoriteItem;
};

export default function FavoriteItemProduct({ favoriteItem }: Props) {
  const { brand, code, slug, image, price, favoriteItemId } = favoriteItem;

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
            <div className="block w-min md:hidden">
              <DeleteFavoriteItemButton favoriteItemId={favoriteItemId} />
            </div>
          </div>
          <p className="font-medium text-zinc-400 text-nowrap">{code}</p>
        </div>

        <AddItemToCartButton
          size="auto"
          variant="favorites"
          product={favoriteItem}
        >
          <span className="hidden xxs:block xs:hidden">
            <Icon name="cart" />
          </span>
          <span className="block xxs:hidden xs:block">
            <Icon name="plus" />
          </span>
          <span className="block xxs:hidden xs:block">Adaugă în coș</span>
        </AddItemToCartButton>

        <p className="text-xl font-bold text-nowrap justify-self-end md:justify-self-start">
          {formatPrice(price)}
        </p>

        <div className="hidden md:block">
          <DeleteFavoriteItemButton favoriteItemId={favoriteItemId} />
        </div>
      </div>
    </CustomLink>
  );
}
