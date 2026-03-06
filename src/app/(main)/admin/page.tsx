import Chart from "@/components/features/admin/components/dashboard/Chart";
import StatCard from "@/components/features/admin/components/dashboard/StatCard";
import { getDashboardStatsAdmin } from "@/lib/actions/admin/getDashboardStatsAdmin";

export const metadata = {
  title: "Admin tablou de bord - TopWatch.md",
  description:
    "Tablou de bord pentru urmărirea comenzilor, produselor, utilizatorilor și performanței magazinului online.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const {
    sales,
    currentMonthSales,
    monthlySales,
    ordersCount,
    productsCount,
    reviewsCount,
    usersCount,
    error,
  } = await getDashboardStatsAdmin();

  if (error) {
    return <div className="font-medium text-gray-400">{error}</div>;
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 gap-4">
        <StatCard name="sales" title="Vânzări" value={sales} />
        <StatCard
          name="sales"
          title="Vânzări lună curentă"
          value={currentMonthSales}
        />
        <StatCard
          name="orders"
          title="Comenzi livrate"
          value={ordersCount}
          pageLink="orders?status=delivered"
        />
        <StatCard
          name="products"
          title="Produse"
          value={productsCount}
          pageLink="products"
        />
        <StatCard
          name="reviews"
          title="Recenzii"
          value={reviewsCount}
          pageLink="reviews"
        />
        <StatCard
          name="users"
          title="Utilizatori"
          value={usersCount}
          pageLink="users"
        />
      </div>
      <Chart monthlySales={monthlySales} />
    </div>
  );
}
