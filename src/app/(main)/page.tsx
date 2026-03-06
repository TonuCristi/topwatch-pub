import CustomLink from "@/components/common/CustomLink";
import Icon from "@/components/common/Icon";
import FeaturesSection from "@/components/features/home/components/FeaturesSection";
import HeroSection from "@/components/features/home/components/HeroSection";
import ProductsSliderSection from "@/components/features/home/components/ProductsSliderSection";
import RequestModelSection from "@/components/features/home/components/RequestModelSection";
import SeeProductsSection from "@/components/features/home/components/SeeProductsSection";
import TestimonialsSection from "@/components/features/home/components/TestimonialsSection";
import VideoSection from "@/components/features/home/components/VideoSection";

import { getProductsByGender } from "@/lib/actions/products/getProductsByGender";
import { getReviewsByRating } from "@/lib/actions/reviews/getReviewsByRating";

export const metadata = {
  metadataBase: new URL("https://www.topwatch.md/"),
  title: "Magazin de Ceasuri în Moldova | Bărbați & Femei – TopWatch.md",
  description:
    "Descoperă cele mai elegante și moderne ceasuri pe TopWatch.md. Magazin online de ceasuri originale, pentru orice stil și ocazie.",
  alternates: {
    canonical: "https://www.topwatch.md",
  },
  keywords: [
    "magazin ceasuri  Moldova",
    "magazin ceasuri  Chișinău",
    "ceasuri bărbați Moldova",
    "ceasuri bărbați Chișinău",
    "ceasuri damă Moldova",
    "ceasuri damă Chișinău",
    "ceasuri de mână Moldova",
    "ceasuri Chișinău",
    "мужские часы Молдова",
    "женские часы Молдова",
    "наручные часы Молдова",
    "часы Кишинёв",
    "магазин часов Кишинёв",
  ],
  openGraph: {
    title: "Magazin de Ceasuri în Moldova | Bărbați & Femei – TopWatch.md",
    description:
      "Descoperă cele mai elegante și moderne ceasuri pe TopWatch.md. Magazin online de ceasuri originale, pentru orice stil și ocazie.",
    url: "https://www.topwatch.md/",
    siteName: "TopWatch.md",
    images: [
      {
        url: "/images/tw-logo.png",
        width: 1200,
        height: 630,
        alt: "Ceasuri originale. Prețuri corecte. Livrare rapidă.",
      },
    ],
    type: "website",
  },
};

export default async function HomePage() {
  const [manResult, womanResult, reviewsResult] = await Promise.all([
    getProductsByGender({
      perPage: 10,
      gender: "man",
    }),
    getProductsByGender({
      perPage: 10,
      gender: "woman",
    }),
    getReviewsByRating(4, 5),
  ]);

  const { products: manProducts, error: manProductsError } = manResult;
  const { products: womanProducts, error: womanProductsError } = womanResult;
  const { reviews, error: reviewsError } = reviewsResult;

  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <VideoSection />
      <SeeProductsSection />
      {(!manProductsError || !womanProductsError) && (
        <>
          <ProductsSliderSection gender="man" products={manProducts} />
          <ProductsSliderSection gender="woman" products={womanProducts} />
        </>
      )}
      <div className="mb-24">
        <RequestModelSection />
      </div>
      {!reviewsError && reviews.length ? (
        <TestimonialsSection reviews={reviews} />
      ) : null}
      <div className="flex justify-center mb-8">
        <CustomLink
          variant="secondary"
          href="/products"
          prefetch
          className="flex items-center gap-2 rounded-4xl text-lg font-semibold border-2 border-primary bg-white text-primary active:bg-white-hover active:border-primary hover:border-primary disabled:bg-white-hover disabled:border-primary py-2 sm:py-4 px-4 sm:px-8 transition-all"
        >
          <span>Treci la cumpărături</span>
          <span className="text-2xl">
            <Icon name="arrowRight" />
          </span>
        </CustomLink>
      </div>
    </>
  );
}
