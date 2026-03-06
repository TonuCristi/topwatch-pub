"use server";

import dbConnect from "@/lib/db";
import ProductModel from "@/lib/models/Product";

export async function getAllBrandsForSitemap() {
  try {
    await dbConnect();

    const brands = await ProductModel.distinct("brand").lean<string[]>();

    return {
      brands: brands.map((brand) => brand.toLowerCase().split(" ").join("-")),
      error: null,
    };
  } catch (error) {
    console.error("Error fetching brands for sitemap:", error);
    return { brands: [], error: "Failed to fetch brands" };
  }
}
