"use client";

import { Activity, useState } from "react";

import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";
import Overlay from "@/components/common/Overlay";
import EditProfileInfoForm from "./EditProfileInfoForm";

import { useClickOutside } from "@/hooks/useClickOutside";
import { cn } from "@/lib/utils/cn";
import { authClient } from "@/lib/auth/auth-client";

export default function UserInfoSection() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const containerRef = useClickOutside(() => setIsOpen(false));

  const [isEditFormOpen, setIsEditFormOpen] = useState<boolean>(false);

  const { data } = authClient.useSession();

  return (
    <>
      <div ref={containerRef}>
        <section className={cn("flex flex-col", isOpen && "gap-4")}>
          <div
            onClick={() => setIsOpen((prev) => !prev)}
            className="flex items-center gap-4 pb-2 border-b-2 border-zinc-300"
          >
            <h2 className="text-lg xs:text-xl font-semibold">
              Informatii personale
            </h2>
            <Activity mode={isOpen ? "visible" : "hidden"}>
              <Button
                size="auto"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsEditFormOpen(true);
                }}
                className="flex items-center gap-2 py-1 ml-auto text-xs xs:text-sm"
              >
                <span>Editează</span>
                <Icon name="pencil" />
              </Button>
            </Activity>
            <span className={cn(!isOpen && "ml-auto")}>
              <Icon name={isOpen ? "arrowUp" : "arrowDown"} />
            </span>
          </div>

          <div
            className={cn(
              "grid transition-all",
              isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
            )}
          >
            <div className="overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div>
                  <p className="font-medium">Nume complet</p>
                  <p className="text-zinc-400">{data?.user.name}</p>
                </div>
                <div>
                  <p className="font-medium">Email</p>
                  <p className="text-zinc-400 no-underline">
                    {data?.user.email}
                  </p>
                </div>
                {/* <div>
                  <p className="font-medium">Număr de telefon</p>
                  <p className="text-zinc-400">{phoneNumber}</p>
                </div> */}
              </div>
            </div>
          </div>
        </section>
      </div>
      {isEditFormOpen && (
        <Overlay>
          <EditProfileInfoForm setIsEditFormOpen={setIsEditFormOpen} />
        </Overlay>
      )}
    </>
  );
}
