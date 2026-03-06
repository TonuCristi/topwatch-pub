"use client";

import { use } from "react";

import Breadcrump from "@/components/common/Breadcrump";
import LocalFavoriteProducts from "./LocalFavoriteProducts";

import { FavoritesContext } from "@/contexts/FavoritesContext";

export default function FavoritesClient() {
  const { localFavorites } = use(FavoritesContext);

  return (
    <div className="min-h-dvh px-4 sm:px-8 2xl:px-0 pb-8 flex flex-col">
      <div className="mb-8">
        <Breadcrump />
      </div>

      <h1 className="font-bold text-xl sm:text-2xl mb-2">Favorite</h1>

      {!localFavorites.length ? (
        <p className="font-medium text-gray-400">
          Nu există produse în favorite.
        </p>
      ) : (
        <p className="font-medium text-gray-400 mb-4">
          Ține minte: stocurile nu așteaptă. Adaugă în coș ce nu vrei să pierzi.
        </p>
      )}

      {!!localFavorites.length && (
        <LocalFavoriteProducts favoriteItems={localFavorites} />
      )}
    </div>
  );
}
