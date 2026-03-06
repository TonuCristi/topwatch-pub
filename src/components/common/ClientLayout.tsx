"use client";

import { ReactNode } from "react";

import Loader from "./Loader";
import Header from "./header/Header";
import Footer from "./footer/Footer";

import { useSyncFavorites } from "../features/favorites/hooks/useSyncFavorites";
import { useSyncCart } from "../features/cart/hooks/useSyncCart";
import { useFavoriteItemsCount } from "../features/favorites/hooks/useFavoriteItemsCount";
import { useCartItemsCount } from "../features/cart/hooks/useCartItemsCount";

type Props = {
  children: ReactNode;
};

export default function ClientLayout({ children }: Props) {
  const { isLoading: isFavoritesSyncLoading } = useSyncFavorites();
  const { isLoading: isCartSyncLoading } = useSyncCart();
  const { isLoading: isFavoriteItemsCountLoading } = useFavoriteItemsCount();
  const { isLoading: isCartItemsCountLoading } = useCartItemsCount();

  const isLoading =
    isFavoritesSyncLoading ||
    isCartSyncLoading ||
    isFavoriteItemsCountLoading ||
    isCartItemsCountLoading;

  if (isLoading) {
    return (
      <div className="h-dvh flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  return (
    <div className="max-w-384 m-auto">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
