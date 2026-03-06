import { useSwiper } from "swiper/react";

import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";

export default function ProductSliderNavigation() {
  const swiper = useSwiper();

  return (
    <>
      <Button
        size="auto"
        variant="empty"
        onClick={() => swiper.slidePrev()}
        className="text-primary text-3xl p-2.5 rounded-full absolute top-1/2 left-2 -translate-y-1/2 disabled:text-zinc-400"
      >
        <Icon name="left" />
      </Button>
      <Button
        size="auto"
        variant="empty"
        onClick={() => swiper.slideNext()}
        className="text-primary text-3xl p-2.5 rounded-full absolute top-1/2 right-2 -translate-y-1/2 disabled:text-zinc-400"
      >
        <Icon name="right" />
      </Button>
    </>
  );
}
