import { ReactNode } from "react";

import Breadcrump from "@/components/common/Breadcrump";
import AdminNavigation from "@/components/features/admin/components/AdminNavigation";
import PageTitle from "@/components/features/admin/components/PageTitle";

import { getSession } from "@/lib/actions/user/session";

type Props = {
  children: ReactNode;
};

export default async function AdminLayout({ children }: Props) {
  const session = await getSession();

  if (!session) {
    return <div className="min-h-dvh">Neautorizat!</div>;
  }

  const userRole = session.user.role as "admin" | "editor" | "user";

  return (
    <div className="min-h-dvh px-4 sm:px-8 2xl:px-0 pb-8">
      <div className="mb-8">
        <Breadcrump />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[20fr_80fr] gap-8">
        <div className="lg:col-start-2">
          <PageTitle />
        </div>
        <div className="lg:row-start-2">
          <AdminNavigation userRole={userRole} />
        </div>
        <div className="lg:row-start-2">{children}</div>
      </div>
    </div>
  );
}
