import FavoritesClient from "@/components/features/favorites/components/FavoritesClient";
import FavoritesServer from "@/components/features/favorites/components/FavoritesServer";

import { getSession } from "@/lib/actions/user/session";

export const metadata = {
  title: "Favorite - TopWatch.md",
  description: "Lista produselor tale favorite.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function FavoritesPage() {
  const session = await getSession();

  if (session) return <FavoritesServer />;

  return <FavoritesClient />;
}
