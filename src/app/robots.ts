import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/login",
        "/register",
        "/profile",
        "/admin",
        "/cart",
        "/favorites",
        "/forgot-password",
        "/reset-password",
      ],
    },
    sitemap: "https://www.topwatch.md/sitemap.xml",
  };
}
