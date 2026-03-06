"use client";

import { FavoriteProduct } from "@/lib/types/favorite";
import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useState,
} from "react";

type FavoritesContext = {
  localFavorites: FavoriteProduct[];
  favoritesCount: number;
  setLocalFavorites: Dispatch<SetStateAction<FavoriteProduct[]>>;
  setFavoritesCount: Dispatch<SetStateAction<number>>;
};

export const FavoritesContext = createContext<FavoritesContext>({
  localFavorites: [],
  favoritesCount: 0,
  setLocalFavorites: () => undefined,
  setFavoritesCount: () => undefined,
});

type Props = {
  children: ReactNode;
};

export default function FavoritesProvider({ children }: Props) {
  const getInitialFavorites = () => {
    try {
      const stored = localStorage.getItem("favorites");
      return stored ? (JSON.parse(stored) as FavoriteProduct[]) : [];
    } catch {
      return [];
    }
  };

  const initialFavorites = getInitialFavorites();

  const [localFavorites, setLocalFavorites] = useState<FavoriteProduct[]>(
    () => initialFavorites,
  );
  const [favoritesCount, setFavoritesCount] = useState<number>(
    () => initialFavorites.length,
  );

  return (
    <FavoritesContext.Provider
      value={{
        localFavorites,
        favoritesCount,
        setLocalFavorites,
        setFavoritesCount,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}
