import Breadcrump from "@/components/common/Breadcrump";
import Orders from "@/components/features/profile/components/Orders";
import ProfileInfo from "@/components/features/profile/components/ProfileInfo";
import { getOrdersByUser } from "@/lib/actions/orders/getOrdersByUser";

import { getSession } from "@/lib/actions/user/session";

export const metadata = {
  title: "Profilul meu - TopWatch.md",
  description: "Gestionează datele personale și comenzile tale.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function ProfilePage() {
  const session = await getSession();

  if (!session) {
    return <div className="min-h-dvh">Neautorizat!</div>;
  }

  const { orders, error } = await getOrdersByUser();

  if (error) {
    return <div className="min-h-dvh">{error}</div>;
  }

  return (
    <div className="min-h-dvh px-4 sm:px-8 2xl:px-0 pb-8">
      <div className="mb-8">
        <Breadcrump />
      </div>

      <h1 className="font-bold text-xl sm:text-2xl mb-2">Profilul meu</h1>
      <p className="font-medium text-gray-400 mb-4">
        Administrează datele personale și urmărește comenzile tale.
      </p>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <ProfileInfo />
        <Orders orders={orders} />
      </div>
    </div>
  );
}
