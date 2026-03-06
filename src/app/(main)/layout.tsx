"use client";

import { ReactNode } from "react";

import Loader from "@/components/common/Loader";
import Header from "@/components/common/header/Header";
import Footer from "@/components/common/footer/Footer";

import { useSyncFavorites } from "@/components/features/favorites/hooks/useSyncFavorites";
import { useSyncCart } from "@/components/features/cart/hooks/useSyncCart";
import { useFavoriteItemsCount } from "@/components/features/favorites/hooks/useFavoriteItemsCount";
import { useCartItemsCount } from "@/components/features/cart/hooks/useCartItemsCount";
import { authClient } from "@/lib/auth/auth-client";

type Props = {
  children: ReactNode;
};

export default function MainLayout({ children }: Props) {
  const { isPending } = authClient.useSession();

  const { isLoading: isFavoritesSyncLoading } = useSyncFavorites();
  const { isLoading: isCartSyncLoading } = useSyncCart();
  const { isLoading: isFavoriteItemsCountLoading } = useFavoriteItemsCount();
  const { isLoading: isCartItemsCountLoading } = useCartItemsCount();

  const isLoading =
    isPending ||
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
