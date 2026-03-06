import { NextResponse, NextRequest } from "next/server";
import { includesUrl } from "./lib/utils/includesUrl";
import { getSession } from "./lib/actions/user/session";

const authRoutes = [
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
];

const protectedRoutes = ["/profile", "/admin"];

const rbac = ["/admin"];

const rbacEditor = [
  "/admin/orders",
  "/admin/users",
  "/admin/roles",
  "/admin/promocodes",
];

function slugify(value: string) {
  return value.toLowerCase().split(" ").join("-");
}

export async function proxy(request: NextRequest) {
  const session = await getSession();

  const url = request.nextUrl;

  const brands = url.searchParams.getAll("brand");

  if (
    url.pathname === "/products" &&
    url.searchParams.size === 1 &&
    brands.length === 1 &&
    brands[0] !== slugify(brands[0])
  ) {
    url.searchParams.set("brand", slugify(brands[0]));

    return NextResponse.redirect(url, 301);
  }

  // Auth routes
  if (session && includesUrl(url.pathname, authRoutes)) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // Protected routes
  if (!session && includesUrl(url.pathname, protectedRoutes)) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // RBAC
  if (
    session &&
    !(session.user.role === "admin" || session.user.role === "editor") &&
    includesUrl(url.pathname, rbac)
  ) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // RBAC Editor
  if (
    session &&
    session.user.role === "editor" &&
    (url.pathname === "/admin" || includesUrl(url.pathname, rbacEditor))
  ) {
    return NextResponse.redirect(new URL("/admin/products", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/login", "/register", "/products", "/profile", "/admin/:path*"],
};
