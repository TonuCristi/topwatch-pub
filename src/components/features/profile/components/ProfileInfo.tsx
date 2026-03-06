"use client";

import Icon from "@/components/common/Icon";
import UserInfoSection from "./UserInfoSection";
// import SecuritySection from "./SecuritySection";

import { authClient } from "@/lib/auth/auth-client";

export default function ProfileInfo() {
  const { data } = authClient.useSession();

  return (
    <div className="flex flex-col">
      <div className="flex gap-4 bg-section-gradient p-4 xl:p-8 rounded-t-md">
        <div className="text-7xl bg-white rounded-full w-25 h-25 flex items-center justify-center border-2 border-primary">
          <Icon name="user" />
        </div>
        <div className="flex flex-col gap-2 text-white">
          <p className="text-md">Bine ai venit</p>
          <h2 className="text-2xl xs:text-3xl md:text-4xl font-semibold">
            {data?.user.name}
          </h2>
          <p className="text-sm">{data?.user.email}</p>
        </div>
      </div>

      <div className="flex flex-col gap-4 border-2 border-primary border-t-0 p-4 xl:p-8 rounded-b-md">
        <UserInfoSection />
        {/* <SecuritySection /> */}
      </div>
    </div>
  );
}
