import { NextRequest, NextResponse } from "next/server";

import dbConnect from "@/lib/db";
import { mapSearchProduct } from "@/lib/utils/mapSearchProduct";
import ProductModel from "@/lib/models/Product";
import { SearchProductResponse } from "@/lib/types/product";

export async function GET(req: NextRequest) {
  const nextUrl = req.nextUrl;

  try {
    await dbConnect();

    const search = nextUrl.searchParams.get("s");

    if (!search) {
      return NextResponse.json(
        { products: [] },
        {
          status: 200,
        },
      );
    }

    const foundProducts = await ProductModel.find({
      $or: [
        { brand: { $regex: search, $options: "i" } },
        { code: { $regex: search, $options: "i" } },
      ],
    })
      .select("brand slug code images price")
      .lean<SearchProductResponse[]>()
      .limit(5);

    return NextResponse.json(
      { products: foundProducts.map((product) => mapSearchProduct(product)) },
      {
        status: 200,
      },
    );
  } catch (error) {
    if (error instanceof Error) {
      return NextResponse.json(
        { message: error.message },
        {
          status: 400,
        },
      );
    }

    return NextResponse.json(
      { message: "Ceva nu a mers bine!" },
      {
        status: 500,
      },
    );
  }
}
