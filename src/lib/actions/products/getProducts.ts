import { mapProduct } from "@/lib/utils/mapProduct";
import { Product, ProductResponse } from "@/lib/types/product";
import dbConnect from "@/lib/db";
import ProductModel from "@/lib/models/Product";
import FavoriteModel from "@/lib/models/Favorite";
import ReviewModel from "@/lib/models/Review";
import { getSession } from "../user/session";
import { ReviewResponse } from "@/lib/types/review";
import { PRODUCTS_BRAND_FILTERS } from "@/lib/constants";

type SearchParams = {
  page: number;
  perPage: number;
  s?: string;
  gender?: "man" | "woman" | "";
  brand: string[];
  price: string[];
  mechanism: string[];
  sort?: "price_asc" | "price_desc" | "popularity" | "";
};

export async function getProducts(
  queryParams: SearchParams,
): Promise<{ pagesCount: number; products: Product[]; error: string | null }> {
  const { page, perPage, s, gender, brand, price, mechanism, sort } =
    queryParams;

  const mechanismMap: Record<string, string> = {
    mecanic: "Mecanic",
    quartz: "Quartz",
    automatic: "Automatic",
    solar: "Solar",
    "citizen-eco-drive": "Citizen Eco-Drive",
  };

  const priceRanges: Record<string, { min?: number; max?: number }> = {
    to5000: { max: 5000 },
    from5000to10000: { min: 5000, max: 10000 },
    from10000to20000: { min: 10000, max: 20000 },
    from20000: { min: 20000 },
  };

  const andConditions = [];

  if (gender) {
    andConditions.push({ gender });
  }

  if (s) {
    andConditions.push({
      $or: [
        { brand: { $regex: s, $options: "i" } },
        { code: { $regex: s, $options: "i" } },
      ],
    });
  }

  if (brand.length > 0) {
    andConditions.push({
      brand: {
        $in: brand.map((b) => PRODUCTS_BRAND_FILTERS[b]).filter(Boolean),
      },
    });
  }

  if (mechanism.length > 0) {
    andConditions.push({
      mechanism: {
        $in: mechanism.map((m) => mechanismMap[m]).filter(Boolean),
      },
    });
  }

  if (price.length > 0) {
    const priceConditions = price
      .map((p) => {
        const range = priceRanges[p];
        if (!range) return null;

        const condition: { $gte?: number; $lte?: number } = {};

        if (range.min !== undefined) condition.$gte = range.min;
        if (range.max !== undefined) condition.$lte = range.max;

        return { price: condition };
      })
      .filter(
        (v): v is { price: { $gte?: number; $lte?: number } } => v !== null,
      );

    if (priceConditions.length > 0) {
      andConditions.push({ $or: priceConditions });
    }
  }

  const query =
    andConditions.length > 0
      ? {
          $and: andConditions,
        }
      : {};

  let sortCondition: Record<string, 1 | -1> = {};

  switch (sort) {
    case "price_asc":
      sortCondition = { price: 1 }; // ascending
      break;
    case "price_desc":
      sortCondition = { price: -1 }; // descending
      break;
    case "popularity":
      // Assuming popularity = number of reviews
      // reviewsCount: -1
      sortCondition = {}; // descending
      break;
    default:
      sortCondition = {}; // no sorting
  }

  try {
    const session = await getSession();

    const userId = session?.user.id;

    await dbConnect();

    const [foundFavorites, foundProductsCount, foundProducts] =
      await Promise.all([
        userId ? FavoriteModel.find({ userId }).lean().select("productId") : [],
        ProductModel.countDocuments(query),
        ProductModel.find(query)
          .select("-__v")
          .lean<ProductResponse[]>()
          .sort(sortCondition)
          .skip((page - 1) * perPage)
          .limit(perPage),
      ]);

    const favoriteIds = new Set<string>(
      foundFavorites.map((foundFavorite) => foundFavorite.productId.toString()),
    );

    const productIds = foundProducts.map((p) => p._id);

    const reviews = await ReviewModel.find({
      productId: { $in: productIds },
    }).lean<ReviewResponse[]>();

    const reviewsMap = reviews.reduce<
      Record<string, { sum: number; count: number }>
    >((acc, review) => {
      const id = review.productId.toString();

      if (!acc[id]) {
        acc[id] = { sum: 0, count: 0 };
      }

      acc[id].sum += review.rating;
      acc[id].count += 1;

      return acc;
    }, {});

    const products = foundProducts.map((product) => {
      const productId = product._id.toString();
      const reviewData = reviewsMap[productId];

      const reviewsCount = reviewData?.count ?? 0;
      const rating =
        reviewsCount === 0 ? 0 : Math.ceil(reviewData.sum / reviewsCount);

      return mapProduct({
        ...product,
        reviewsCount,
        rating,
        isFavorite: session ? favoriteIds.has(productId) : false,
      });
    });

    return {
      pagesCount: Math.ceil(foundProductsCount / perPage),
      products: JSON.parse(JSON.stringify(products)),
      error: null,
    };
  } catch (error) {
    return {
      pagesCount: 0,
      products: [],
      error: error instanceof Error ? error.message : "Ceva nu a mers bine!",
    };
  }
}
