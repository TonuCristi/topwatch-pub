import CustomLink from "@/components/common/CustomLink";
import Icon from "@/components/common/Icon";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative h-100 sm:h-160 lg:h-200 2xl:rounded-xl mb-24 overflow-hidden">
      <Image
        src="/images/bg-hero-gradient.webp"
        loading="eager"
        alt="Hero section image"
        fill
        quality={75}
        unoptimized
        className="z-0 2xl:rounded-xl object-top object-cover"
      />
      <div className="h-full p-4 sm:p-8 text-white flex justify-between items-start flex-col-reverse sm:flex-row relative z-10">
        <div className="flex flex-col items-start gap-4 h-full">
          <h1 className="uppercase font-black text-2xl xxxs:text-3xl md:text-5xl xl:text-6xl tracking-wider mt-auto xl:mt-0">
            topwatch.md
          </h1>
          <p className="font-medium mb-4">
            „Ceasuri originale. Prețuri corecte. Livrare rapidă.”
          </p>
          <div className="flex items-center flex-col home-section:flex-row gap-4">
            <CustomLink
              size="full"
              variant="secondary"
              href="tel:+37360189078"
              className="xxs:px-4 flex justify-center items-center gap-1 font-bold"
            >
              <span>Contactează-ne</span>
              <span className="text-lg">
                <Icon name="phone" />
              </span>
            </CustomLink>
            <CustomLink
              size="full"
              variant="empty"
              prefetch
              href="/products"
              className="py-2 px-4 flex justify-center items-center gap-1 font-bold border-2 border-white active:bg-zinc-800 hover:bg-zinc-800 transition-all rounded-md"
            >
              <span>Vezi modelele</span>
              <span className="text-lg">
                <Icon name="arrowRight" />
              </span>
            </CustomLink>
          </div>
        </div>
      </div>
    </section>
  );
}
