import { getAllBrandsForSitemap } from "@/lib/actions/products/getAllBrandsForSitemap";
import { getAllProductsForSitemap } from "@/lib/actions/products/getAllProductsForSitemap";
import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://www.topwatch.md";

  const [productsResult, brandsResult] = await Promise.all([
    getAllProductsForSitemap(),
    getAllBrandsForSitemap(),
  ]);

  const { products, error: productsError } = productsResult;

  const { brands, error: brandsError } = brandsResult;

  const categories = ["man", "woman"];

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/products`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/terms-conditions`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
  ];

  if (productsError && brandsError) {
    return staticRoutes;
  }

  const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
    url: product.url,
    lastModified: new Date(product.lastModified),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const brandsRoutes: MetadataRoute.Sitemap = brands.map((brand) => ({
    url: `https://www.topwatch.md/products?brand=${brand}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  const categoryRoutes: MetadataRoute.Sitemap = categories.map((category) => ({
    url: `${baseUrl}/products?gender=${category}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...productRoutes,
    ...brandsRoutes,
    ...categoryRoutes,
  ];
}
