import { PRODUCTS_PER_PAGE } from "../constants";

type SearchParams = {
  page: number;
  perPage: number;
  s: string;
  gender: "man" | "woman" | "";
  brand: string[];
  price: string[];
  mechanism: string[];
  sort: "price_asc" | "price_desc" | "popularity" | "";
};

export function mapProductSearchParams(searchParams: {
  [key: string]: string | number | string[] | undefined;
}): SearchParams {
  const { page, perPage, s, gender, brand, price, mechanism, sort } =
    searchParams;

  return {
    page: page ? Number(page) : 1,
    perPage:
      perPage && !Array.isArray(perPage) ? Number(perPage) : PRODUCTS_PER_PAGE,
    s: s && !Array.isArray(s) ? s.toString().toLowerCase() : "",
    gender:
      gender &&
      !Array.isArray(gender) &&
      (gender === "man" || gender === "woman") &&
      !Number.isInteger(gender)
        ? gender
        : "",
    brand: Array.isArray(brand)
      ? brand
      : typeof brand === "string"
        ? [brand]
        : [],
    price: Array.isArray(price)
      ? price
      : typeof price === "string"
        ? [price]
        : [],
    mechanism: Array.isArray(mechanism)
      ? mechanism
      : typeof mechanism === "string"
        ? [mechanism]
        : [],
    sort:
      sort &&
      !Array.isArray(sort) &&
      (sort === "price_asc" ||
        sort === "price_desc" ||
        sort === "popularity") &&
      !Number.isInteger(sort)
        ? sort
        : "",
  };
}
