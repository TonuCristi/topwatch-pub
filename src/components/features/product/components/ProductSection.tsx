import CustomLink from "@/components/common/CustomLink";
import Icon from "@/components/common/Icon";
import ProductImageSlider from "./ProductImageSlider";
import AddProductToCartButton from "./AddItemToCartButton";
import TrustBadges from "./TrustBadges";
import BuyNowButton from "./BuyNowButton";

import { Product } from "@/lib/types/product";
import { formatPrice } from "@/lib/utils/formatPrice";

const productFeatures = ["Livrare gratuită", "Garanție 2 ani"];

type Props = {
  product: Product;
};

export default function ProductSection({ product }: Props) {
  const {
    id,
    brand,
    code,
    slug,
    price,
    images,
    caseDiameter,
    mechanism,
    caseMaterial,
    reviewsCount,
    rating,
  } = product;

  const stars = Array.from({ length: 5 }, (_, i) => i + 1);

  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-[65fr_35fr] gap-4 sm:gap-8 mb-16">
      <ProductImageSlider product={product} images={images} />

      <div className="lg:py-8 flex flex-col">
        <h1 className="font-bold mb-2 text-4xl lg:text-5xl">{brand}</h1>

        <p className="text-zinc-700 font-medium text-2xl lg:text-3xl mb-4">
          {code}
        </p>

        <div className="flex items-center gap-4 mb-8 xs:mb-14">
          <div className="flex items-center gap-2">
            <div className="text-xl flex items-center text-yellow-500">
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
          <CustomLink
            href="#reviews"
            variant="empty"
            className="font-medium text-zinc-400 text-xs w-min transition-all hover:text-primary underline"
          >
            Vezi recenzii
          </CustomLink>
        </div>

        <div className="mb-8">
          <ul className="flex flex-col gap-2 list-disc marker:text-xl mb-2 pl-6">
            <li>Diametru carcasă: {caseDiameter}</li>
            <li>Mecanism: {mechanism}</li>
            <li>Material carcasă: {caseMaterial}</li>
          </ul>
          <CustomLink
            href="#specs"
            variant="empty"
            className="underline font-medium text-zinc-400 transition-all hover:text-primary"
          >
            Vezi mai mult
          </CustomLink>
        </div>

        <div className="flex xxs:items-center flex-col xxs:flex-row gap-4 text-primary font-medium uppercase mb-8">
          {productFeatures.map((feature) => (
            <p
              key={feature}
              className="bg-zinc-200/50 py-2 px-4 xs:px-8 rounded-4xl w-min xxs:w-auto text-nowrap"
            >
              {feature}
            </p>
          ))}
        </div>

        <p className="text-success text-xs xxs:test-sm flex items-center gap-1 mt-auto mb-2">
          <Icon name="box" />
          <span>În stoc</span>
        </p>

        <p className="font-bold text-3xl mb-4">{formatPrice(price)}</p>

        <div className="flex xs:items-center flex-col xs:flex-row gap-2 mb-8">
          <AddProductToCartButton
            size="full"
            variant="product"
            product={{ id, brand, code, image: images[0], slug, price }}
          >
            Adaugă în coș
          </AddProductToCartButton>
          <BuyNowButton
            product={{ id, brand, code, image: images[0], slug, price }}
          />
        </div>

        <div className="self-center">
          <TrustBadges />
        </div>
      </div>
    </section>
  );
}
