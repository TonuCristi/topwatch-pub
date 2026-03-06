"use client";

import { ReactNode, useEffect } from "react";
import { createPortal } from "react-dom";

import Button from "./Button";
import Icon from "./Icon";

type Props = {
  children: ReactNode;
  onClose?: () => void;
};

export default function Overlay({ children, onClose }: Props) {
  useEffect(() => {
    const scrollY = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";

    return () => {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      window.scrollTo(0, scrollY);
    };
  }, []);

  return createPortal(
    <div className="fixed top-0 left-0 bg-zinc-900/50 backdrop-blur-xs w-full h-full flex items-center justify-center p-4 z-50">
      {!!onClose && (
        <Button
          variant="empty"
          onClick={() => {
            if (!!onClose) onClose();
          }}
          className="absolute top-5 right-5 *:stroke-3 text-lg w-8 h-8 bg-white flex items-center justify-center rounded-full"
        >
          <Icon name="xMark" />
        </Button>
      )}
      {children}
    </div>,
    document.body,
  );
}
