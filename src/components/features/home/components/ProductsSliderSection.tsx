"use client";

import { useRef, useState } from "react";

import ProductCard from "../../../../components/features/products/components/ProductCard";
import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";
import CustomLink from "@/components/common/CustomLink";

import { Product } from "@/lib/types/product";
import { Swiper, SwiperSlide } from "swiper/react";
import { Swiper as SwiperType } from "swiper";
import "swiper/css";
import { useIsMobile } from "@/hooks/useIsMobile";
import { cn } from "@/lib/utils/cn";

type Props = {
  gender: "man" | "woman";
  products: Product[];
};

export default function ProductsSliderSection({ gender, products }: Props) {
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

  const isMobile = useIsMobile();

  const visibleProducts = isMobile
    ? products.slice(0, 5)
    : products.slice(0, 10);

  const title = gender === "man" ? "bărbați" : "femei";

  const seeAllProductsImage =
    gender === "man" ? "/images/man.webp" : "/images/woman.webp";

  return (
    <section className="px-4 sm:px-8 py-2 2xl:px-0 mb-24">
      <div className="flex items-center justify-between gap-2 mb-4 pb-4 border-b border-zinc-300">
        <h2 className="text-2xl font-bold">Ceasuri pentru {title}</h2>

        <div className="hidden sm:flex items-center justify-end gap-4 mb-4 ">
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
        {visibleProducts.map((product) => (
          <SwiperSlide
            key={product.id}
            style={{ width: "auto", height: "auto" }}
          >
            <ProductCard product={product} />
          </SwiperSlide>
        ))}
        <SwiperSlide
          style={{
            width: "auto",
            height: "auto",
          }}
        >
          <div
            style={{
              backgroundImage: `url(${seeAllProductsImage})`,
              height: "100%",
            }}
            className="w-64 rounded-md bg-center bg-cover bg-no-repeat overflow-hidden"
          >
            <CustomLink
              href={`/products?gender=${gender}`}
              variant="empty"
              className="backdrop-blur-xs backdrop-brightness-50 h-full w-full flex items-center justify-center flex-col gap-4 p-4 hover:[&>*:nth-child(2)]:bg-white-hover hover:[&>*:nth-child(2)]:border-white-hover text-wrap"
            >
              <h2 className="uppercase text-white text-3xl text-center font-bold tracking-wider leading-12">
                Vezi toate ceasurile pentru {title}
              </h2>
              <Button
                size="auto"
                className="text-primary border-white font-medium bg-white w-4/5 rounded-3xl mt-auto"
              >
                Apasă aici
              </Button>
            </CustomLink>
          </div>
        </SwiperSlide>
      </Swiper>
    </section>
  );
}
