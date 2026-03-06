"use client";

import { ReactNode, useState } from "react";

import Button from "./Button";
import Icon from "./Icon";

import { useClickOutside } from "@/hooks/useClickOutside";
import { cn } from "@/lib/utils/cn";

type Props = {
  title: ReactNode;
  autoClose?: boolean;
  children: ReactNode;
};

export default function Accordion({
  title,
  autoClose = true,
  children,
}: Props) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const containerRef = useClickOutside(handleClose);

  function handleClose() {
    if (autoClose) {
      setIsOpen(false);
    }
  }

  return (
    <div>
      <Button
        variant="empty"
        onClick={() => setIsOpen((prev) => !prev)}
        className="font-semibold py-4 text-left flex items-center gap-4 justify-between"
      >
        <span>{title}</span>
        <Icon name={isOpen ? "arrowUp" : "arrowDown"} />
      </Button>
      <div
        className={cn(
          "grid transition-all",
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <div ref={containerRef} className="mb-4">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
