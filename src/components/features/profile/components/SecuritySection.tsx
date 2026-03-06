"use client";

import { Activity, useState } from "react";

import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";
import Overlay from "@/components/common/Overlay";
import ChangePasswordForm from "./ChangePasswordForm";

import { useClickOutside } from "@/hooks/useClickOutside";
import { cn } from "@/lib/utils/cn";

export default function SecuritySection() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const containerRef = useClickOutside(() => setIsOpen(false));

  const [isChangePasswordFormOpen, setIsChangePasswordFormOpen] =
    useState<boolean>(false);

  return (
    <>
      <section className={cn("flex flex-col", isOpen && "gap-4")}>
        <div
          onClick={() => setIsOpen((prev) => !prev)}
          className="flex items-center gap-4 pb-2 border-b-2 border-zinc-300 w-full"
        >
          <h2 className="text-lg xs:text-xl font-semibold">Securitate</h2>
          <Activity mode={isOpen ? "visible" : "hidden"}>
            <Button
              size="auto"
              onClick={(e) => {
                e.stopPropagation();
                setIsChangePasswordFormOpen(true);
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
            <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-3">
              <div className="">
                <p className="font-medium">Parola</p>
                <p className="text-zinc-400">*********</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {isChangePasswordFormOpen && (
        <Overlay>
          <ChangePasswordForm
            setIsChangePasswordFormOpen={setIsChangePasswordFormOpen}
          />
        </Overlay>
      )}
    </>
  );
}
