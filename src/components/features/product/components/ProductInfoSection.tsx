import Accordion from "@/components/common/Accordion";
import ProductSpecs from "./ProductSpecs";
import ReviewsSection from "./ReviewsSection";

import { Product } from "@/lib/types/product";

type Props = {
  product: Product;
};

export default function ProductInfoSection({ product }: Props) {
  return (
    <section className="w-full sm:w-10/12 md:w-3/4 xl:w-1/2 m-auto mb-16">
      <ul className="[&>*:nth-child(1)]:border-t">
        <li id="specs" className="border-b border-zinc-200 scroll-mt-24">
          <Accordion title="Specificații">
            <ProductSpecs product={product} />
          </Accordion>
        </li>
        <li id="reviews" className="border-b border-zinc-200 scroll-mt-24">
          <Accordion title="Recenzii" autoClose={false}>
            <ReviewsSection productId={product.id} />
          </Accordion>
        </li>
      </ul>
    </section>
  );
}
