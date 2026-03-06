"use client";

import { use } from "react";

import CustomLink from "../CustomLink";
import Icon from "../Icon";

import { FavoritesContext } from "@/contexts/FavoritesContext";
import { cn } from "@/lib/utils/cn";
import { MAX_COUNT_FAVORITES } from "@/lib/constants";

export default function FavoritesPageLink() {
  const { favoritesCount } = use(FavoritesContext);

  return (
    <CustomLink
      variant="empty"
      aria-label="View favorites"
      href="/favorites"
      className="text-xl flex items-center justify-center relative *:stroke-2"
    >
      <Icon name="heart" />
      {favoritesCount > 0 && (
        <span
          className={cn(
            "absolute bottom-3/5 left-3/5 text-xs bg-red-500 text-white rounded-full w-3.5 h-3.5 flex items-center justify-center",
            favoritesCount > MAX_COUNT_FAVORITES && "w-min px-0.5",
          )}
        >
          {favoritesCount > MAX_COUNT_FAVORITES ? "9+" : favoritesCount}
        </span>
      )}
    </CustomLink>
  );
}
