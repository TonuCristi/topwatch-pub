"use client";

import { Activity, useState } from "react";

import Button from "../Button";
import Icon from "../Icon";
import CustomLink from "../CustomLink";
import ConfirmationModal from "../ConfirmationModal";

import { useClickOutside } from "@/hooks/useClickOutside";
import { authClient } from "@/lib/auth/auth-client";
import { useLogout } from "@/components/features/authentication/hooks/useLogout";

const links = [
  {
    href: "profile",
    label: "Profil",
    icon: <Icon name="user" />,
  },
  {
    href: "admin",
    label: "Admin",
    icon: <Icon name="settings" />,
  },
];

export default function UserDropdown() {
  const { data } = authClient.useSession();
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const containerRef = useClickOutside(() => setIsDropdownOpen(false));
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState<boolean>(false);
  const { isLoading, logout } = useLogout();

  return (
    <>
      <div className="relative">
        <Button
          onClick={() => setIsDropdownOpen((prev) => !prev)}
          className="flex items-center justify-center gap-2 px-2 xs:px-4 sm:w-52"
        >
          <span className="font-medium truncate hidden sm:block">
            {data?.user.name}
          </span>
          <span className="font-medium hidden xs:block sm:hidden">Meniu</span>
          <span className="*:stroke-3 hidden xs:block">
            <Icon name={isDropdownOpen ? "arrowUp" : "arrowDown"} />
          </span>
          <span className="*:stroke-3 xs:hidden">
            <Icon name="user" />
          </span>
        </Button>

        <Activity mode={isDropdownOpen ? "visible" : "hidden"}>
          <div
            ref={containerRef}
            className="absolute top-full right-0 mt-2 z-50 w-44 xs:w-52 sm:w-full"
          >
            <ul className="rounded-md bg-white text-primary overflow-hidden w-full shadow-xl">
              {links.map((link) =>
                link.href === "admin" &&
                !(
                  data?.user.role === "admin" || data?.user.role === "editor"
                ) ? null : (
                  <li key={link.label} onClick={() => setIsDropdownOpen(false)}>
                    <CustomLink
                      href={`/${link.href}`}
                      variant="secondary"
                      className="p-2 w-full rounded-none transition-all flex items-center gap-2 justify-between font-semibold"
                    >
                      <span>{link.label}</span>
                      {link.icon}
                    </CustomLink>
                  </li>
                ),
              )}

              <li>
                <Button
                  variant="empty"
                  disabled={isLoading}
                  onClick={() => setIsLogoutModalOpen(true)}
                  className="text-left p-2 hover:bg-white-hover hover:border-white-hover border-2 border-white font-semibold transition-all flex items-center gap-2 justify-between"
                >
                  <span>Ieșire</span>
                  <Icon name="logOut" />
                </Button>
              </li>
            </ul>
          </div>
        </Activity>
      </div>
      {isLogoutModalOpen && (
        <ConfirmationModal
          title="Ești sigur că vrei să te deloghezi?"
          description="Vei fi delogat din contul tău și va trebui să te autentifici din nou."
          aproveText="Da, deloghează-mă"
          rejectText="Anulează"
          onAprove={() => logout()}
          onReject={() => setIsLogoutModalOpen(false)}
          isLoading={isLoading}
        />
      )}
    </>
  );
}
