"use server";

import dbConnect from "@/lib/db";
import ProductModel from "@/lib/models/Product";

export async function getAllProductsForSitemap(): Promise<{
  products: { url: string; lastModified: string }[];
  error: string | null;
}> {
  try {
    await dbConnect();

    const foundProducts = await ProductModel.find()
      .select("slug updatedAt")
      .lean<{ slug: string; updatedAt: string }[]>();

    return {
      products: foundProducts.map((p) => ({
        url: `https://www.topwatch.md/products/${encodeURIComponent(p.slug)}`,
        lastModified: new Date(p.updatedAt).toISOString(),
      })),
      error: null,
    };
  } catch (error) {
    return {
      products: [],
      error: error instanceof Error ? error.message : "Ceva nu a mers bine!",
    };
  }
}
