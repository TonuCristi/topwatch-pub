import Breadcrump from "@/components/common/Breadcrump";
import FavoriteProducts from "./FavoriteProducts";

import { getFavoriteItems } from "@/lib/actions/favorite/getFavoriteItems";

export default async function FavoritesServer() {
  const { favoriteItems, error } = await getFavoriteItems();

  if (error) {
    return <div className="min-h-dvh">{error}</div>;
  }

  return (
    <div className="min-h-dvh px-4 sm:px-8 2xl:px-0 pb-8 flex flex-col">
      <div className="mb-8">
        <Breadcrump />
      </div>

      <h1 className="font-bold text-xl sm:text-2xl mb-2">Favorite</h1>

      {!favoriteItems.length ? (
        <p className="font-medium text-gray-400">
          Nu există produse în favorite.
        </p>
      ) : (
        <p className="font-medium text-gray-400 mb-4">
          Ține minte: stocurile nu așteaptă. Adaugă în coș ce nu vrei să pierzi.
        </p>
      )}

      {!!favoriteItems.length && (
        <FavoriteProducts favoriteItems={favoriteItems} />
      )}
    </div>
  );
}
