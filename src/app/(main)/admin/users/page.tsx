import Pagination from "@/components/common/pagination/Pagination";
import UserCard from "@/components/features/admin/components/users/UserCard";
import { getUsersAdmin } from "@/lib/actions/admin/getUsersAdmin";
import { USERS_ADMIN_PER_PAGE } from "@/lib/constants";

export const metadata = {
  title: "Admin utilizatori - TopWatch.md",
  description: "Administrare utilizatori: adăugare, editare, ștergere.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function UsersPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const queryParams = await searchParams;

  const page = queryParams.page;

  const { pagesCount, users, error } = await getUsersAdmin(
    page ? Number(page) : 1,
    USERS_ADMIN_PER_PAGE,
  );

  if (error) {
    return <div className="font-medium text-gray-400">{error}</div>;
  }

  if (!pagesCount) {
    return <p className="font-medium text-gray-400">Nu există utilizatori.</p>;
  }

  return (
    <div className="flex flex-col gap-8">
      <ul className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {users.map((user) => (
          <li key={user.id}>
            <UserCard user={user} />
          </li>
        ))}
      </ul>
      {pagesCount > 1 && (
        <div className="self-center">
          <Pagination pagesCount={pagesCount} />
        </div>
      )}
    </div>
  );
}
