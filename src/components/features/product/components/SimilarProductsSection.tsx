"use client";

import { useRef, useState } from "react";

import ProductCard from "../../products/components/ProductCard";
import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";
import CustomLink from "@/components/common/CustomLink";

import { Product } from "@/lib/types/product";
import { cn } from "@/lib/utils/cn";
import { Swiper, SwiperSlide } from "swiper/react";
import { Swiper as SwiperType } from "swiper";

type Props = {
  brand: string;
  products: Product[];
};

export default function SimilarProductsSection({ brand, products }: Props) {
  const swiperRef = useRef<SwiperType | null>(null);
  const [isBeginning, setIsBeginning] = useState<boolean>(true);
  const [isEnd, setIsEnd] = useState<boolean>(false);

  function handleSlidePrev() {
    if (swiperRef.current && !isBeginning) {
      swiperRef.current.slidePrev();
    }
  }

  function handleSlideNext() {
    if (swiperRef.current && !isEnd) {
      swiperRef.current.slideNext();
    }
  }

  function handleSlideChange(swiper: SwiperType) {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  }

  const formattedBrand = brand.toLowerCase().split(" ").join("-");

  return (
    <section>
      <h2 className="text-center text-2xl sm:text-3xl font-semibold mb-6">
        Ar putea să îți placă
      </h2>

      <div className="flex justify-center mb-8">
        <CustomLink
          variant="empty"
          href={`/products?brand=${formattedBrand}`}
          className="px-4 py-2 rounded-4xl bg-zinc-200 active:bg-zinc-300 hover:bg-zinc-300 transition-all"
        >
          Vezi mai multe modele de la -{" "}
          <strong className="border-b border-primary pb-0.5">{brand}</strong>
        </CustomLink>
      </div>

      <div className="hidden sm:flex items-center justify-end gap-4 mb-4">
        <Button
          size="auto"
          variant="empty"
          disabled={isBeginning}
          onClick={handleSlidePrev}
          className={cn(
            "bg-primary text-white text-lg p-2.5 rounded-full",
            isBeginning && "opacity-50 cursor-not-allowed",
          )}
        >
          <Icon name="arrowLeft" />
        </Button>
        <Button
          size="auto"
          variant="empty"
          disabled={isEnd}
          onClick={handleSlideNext}
          className={cn(
            "bg-primary text-white text-lg p-2.5 rounded-full",
            isEnd && "opacity-50 cursor-not-allowed",
          )}
        >
          <Icon name="arrowRight" />
        </Button>
      </div>

      <Swiper
        onSwiper={(swiper) => {
          swiperRef.current = swiper;

          setIsBeginning(swiper.isBeginning);
          setIsEnd(swiper.isEnd);
        }}
        onSlideChange={handleSlideChange}
        onReachBeginning={() => setIsBeginning(true)}
        onReachEnd={() => setIsEnd(true)}
        onFromEdge={() => {
          if (swiperRef.current) {
            setIsBeginning(swiperRef.current.isBeginning);
            setIsEnd(swiperRef.current.isEnd);
          }
        }}
        spaceBetween={10}
        slidesPerView="auto"
        freeMode={true}
        style={{
          padding: "0 0 0.5rem 0.3rem",
        }}
      >
        {products.map((product) => (
          <SwiperSlide
            key={product.id}
            style={{ width: "auto", height: "auto" }}
          >
            <ProductCard product={product} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
