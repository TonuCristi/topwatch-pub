"use client";

import "swiper/css";
import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";
import Image from "next/image";
import ToggleFavoriteButton from "./ToggleFavoriteButton";

import { cn } from "@/lib/utils/cn";
import { Product } from "@/lib/types/product";
import { Swiper as SwiperType } from "swiper";

type Props = {
  product: Product;
  images: string[];
};

export default function ProductImageSlider({ product, images }: Props) {
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const dots = Array.from({ length: images.length }, (_, i) => i);

  function handleSlidePrev() {
    if (swiperRef.current) {
      swiperRef.current.slidePrev();
    }
  }

  function handleSlideNext() {
    if (swiperRef.current) {
      swiperRef.current.slideNext();
    }
  }

  return (
    <div className="relative p-2 bg-zinc-200/50 rounded-md w-full flex items-center justify-center overflow-hidden">
      <Swiper
        slidesPerView={1}
        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        style={{
          height: "100%",
          width: "100%",
          padding: "2rem 0",
        }}
      >
        {images.map((image, i) => (
          <SwiperSlide
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Image
              src={image}
              alt={`${product.brand} ${product.code}`}
              loading="eager"
              width="500"
              height="500"
              fetchPriority="high"
              unoptimized
              className="aspect-square object-cover"
            />
          </SwiperSlide>
        ))}

        <div className="absolute top-5 right-5 z-10">
          <ToggleFavoriteButton variant="product" product={product} />
        </div>

        <Button
          size="auto"
          variant="empty"
          onClick={handleSlidePrev}
          className="text-primary text-3xl p-2.5 rounded-full absolute top-1/2 left-2 -translate-y-1/2 disabled:text-zinc-400 z-10"
        >
          <Icon name="left" />
        </Button>
        <Button
          size="auto"
          variant="empty"
          onClick={handleSlideNext}
          className="text-primary text-3xl p-2.5 rounded-full absolute top-1/2 right-2 -translate-y-1/2 disabled:text-zinc-400 z-10"
        >
          <Icon name="right" />
        </Button>

        <ul className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-top gap-1 z-10">
          {dots.map((dot) => (
            <div key={dot} className="w-3 h-3 flex justify-center">
              <li
                className={cn(
                  "rounded-full w-1 h-1 transition-all bg-zinc-300",
                  activeIndex === dot && "bg-primary w-2 h-2",
                )}
              ></li>
            </div>
          ))}
        </ul>
      </Swiper>
    </div>
  );
}
