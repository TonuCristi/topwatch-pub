import { Inter } from "next/font/google";
import "./globals.css";
import type { Metadata } from "next";
import { ReactNode } from "react";
import { Toaster } from "react-hot-toast";
import { GoogleTagManager } from "@next/third-parties/google";

import FavoritesProvider from "@/contexts/FavoritesContext";
import CartProvider from "@/contexts/CartContext";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.topwatch.md/"),
  title: "TopWatch.md | Ceasuri originale. Prețuri corecte. Livrare rapidă",
  description:
    "TopWatch.md – magazin online de ceasuri elegante, moderne și originale pentru orice stil.",
  icons: {
    icon: "/images/icon-logo.png",
    shortcut: "/images/icon-logo.png",
    apple: "/images/icon-logo.png",
    other: {
      rel: "apple-touch-icon-precomposed",
      url: "/images/icon-logo.png",
    },
  },

  keywords: [
    "TopWatch.md",
    "ceasuri",
    "ceasuri elegante",
    "ceasuri de lux",
    "magazin ceasuri online",
    "cumpără ceasuri",
  ],

  openGraph: {
    siteName: "TopWatch.md",
    type: "website",
    locale: "ro_MD",
    images: [
      {
        url: "/images/tw-logo.png",
        width: 1200,
        height: 630,
        alt: "TopWatch.md - Magazin de ceasuri",
      },
    ],
  },
};

const inter = Inter({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <GoogleTagManager
        gtmId={`${process.env.NEXT_PUBLIC_GOOGLE_TAG_MANAGER_ID}`}
      />
      <body className={`${inter.className}`}>
        <CartProvider>
          <FavoritesProvider>{children}</FavoritesProvider>
        </CartProvider>

        <Toaster
          position="top-center"
          toastOptions={{
            className:
              "bg-zinc-400 text-primary border-2 border-primary font-medium",
            duration: 3000,
            removeDelay: 1000,
          }}
        />
      </body>
    </html>
  );
}
