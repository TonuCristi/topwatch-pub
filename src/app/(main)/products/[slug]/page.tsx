import { Metadata } from "next";

import Breadcrump from "@/components/common/Breadcrump";
import ProductInfoSection from "@/components/features/product/components/ProductInfoSection";
import ProductSection from "@/components/features/product/components/ProductSection";
import SimilarProductsSection from "@/components/features/product/components/SimilarProductsSection";
import Icon from "@/components/common/Icon";
import CustomLink from "@/components/common/CustomLink";

import { getProduct } from "@/lib/actions/products/getProduct";
import { formatPrice } from "@/lib/utils/formatPrice";
import { getSimilarProducts } from "@/lib/actions/products/getSimilarProducts";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const { product, error: productError } = await getProduct(slug);

  if (!product || productError) {
    return {
      title: "Ceasul nu a fost gasit | TopWatch.md",
      description: "Ceasul solicitat nu a fost găsit.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const {
    brand,
    code,
    price,
    images,
    caseDiameter,
    caseMaterial,
    mechanism,
    waterResistance,
    gender,
  } = product;

  const mainImage = images[0];

  const baseUrl = "https://www.topwatch.md";

  const formattedPrice = formatPrice(price);

  function checkSpec(label: string, fallback: string, spec: string | number) {
    return `${spec ? `${label} ${spec}` : fallback}`;
  }

  const formattedCaseMaterial = checkSpec("Material carcasă", "", caseMaterial);
  const formattedMechanism = checkSpec("Mecanism", "", mechanism);
  const formattedWaterResistance = checkSpec(
    "Rezistență la apă",
    "",
    waterResistance,
  );

  const genderName = gender === "man" ? "bărbați" : "femei";

  const longDescription = `${brand} ${code} - ${formattedCaseMaterial} ${caseDiameter}, ${formattedMechanism}, ${formattedWaterResistance}. Livrare gratuită. Livrare rapidă. 2 ani garanție. TopWatch.md`;
  const shortDescription = `${brand} ${code} - Acum la doar ${formattedPrice} cu 2 ani garanție. Livrare gratuită și rapidă. TopWatch.md`;

  return {
    title: `${brand} ${code} - ${formattedPrice}`,
    description: longDescription,
    applicationName: "TopWatch.md",
    alternates: {
      canonical: `https://www.topwatch.md/products/${product.slug}`,
    },
    keywords: [
      brand,
      code,
      `ceas ${brand} ${code}`,
      "ceasuri de lux",
      "ceasuri premium",
      "ceasuri originale",
      "rezistent la apă",
      `ceasuri ${genderName}`,
    ],

    openGraph: {
      title: `${brand} ${code}`,
      description: shortDescription,
      url: `${baseUrl}/products/${product.slug}`,
      siteName: "TopWatch.md",
      images: [
        {
          url: mainImage,
          width: 1200,
          height: 630,
          alt: `Ceas ${brand} ${code}`,
        },
      ],
      type: "website",
      locale: "ro_MD",
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
      },
    },

    twitter: {
      card: "summary_large_image",
      title: `${brand} ${code}`,
      description: shortDescription,
      images: [mainImage],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;

  const { product, error: productError } = await getProduct(slug);

  if (productError) {
    return (
      <div className="min-h-dvh px-4 sm:px-8 2xl:px-0 pb-8">{productError}</div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-dvh px-4 sm:px-8 2xl:px-0 pb-8">
        Produsul nu a fost găsit!
      </div>
    );
  }

  const { products, error: productsError } = await getSimilarProducts(
    { perPage: 10, search: product.brand },
    product.id,
  );

  return (
    <div className="min-h-dvh px-4 sm:px-8 2xl:px-0 pb-8 flex flex-col">
      <div className="mb-8">
        <Breadcrump
          lastPage={{
            label: `${product.brand} ${product.code}`,
            pathname: product.slug,
          }}
        />
      </div>

      <ProductSection product={product} />

      <ProductInfoSection product={product} />

      {!productsError && (
        <div className="mb-8">
          <SimilarProductsSection brand={product.brand} products={products} />
        </div>
      )}

      <div className="flex justify-center">
        <CustomLink
          variant="secondary"
          href="/products"
          prefetch
          className="flex items-center gap-2 rounded-4xl text-lg font-semibold border-2 border-primary bg-white text-primary active:bg-white-hover active:border-primary hover:border-primary disabled:bg-white-hover disabled:border-primary py-2 sm:py-4 px-4 sm:px-8 transition-all"
        >
          <span className="text-2xl">
            <Icon name="arrowLeft" />
          </span>
          <span>Înapoi la cumpărături</span>
        </CustomLink>
      </div>
    </div>
  );
}
