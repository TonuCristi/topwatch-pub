import LocalFavoriteItemProduct from "./LocalFavoriteItemProduct";

import { FavoriteProduct } from "@/lib/types/favorite";

type Props = {
  favoriteItems: FavoriteProduct[];
};

export default function LocalFavoriteProducts({ favoriteItems }: Props) {
  return (
    <ul className="border-2 border-zinc-300 rounded-md px-4 pt-4 flex flex-col gap-4 divide-y-2 divide-zinc-300">
      {favoriteItems.map((favoriteItem) => (
        <li key={favoriteItem.id} className="pb-4">
          <LocalFavoriteItemProduct favoriteItem={favoriteItem} />
        </li>
      ))}
    </ul>
  );
}
