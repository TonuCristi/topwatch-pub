"use client";

import { ReactNode } from "react";
import { authClient } from "@/lib/auth/auth-client";

type Props = {
  children: ReactNode;
  fallback?: ReactNode;
};

export default function ActionGuard({ children, fallback = null }: Props) {
  const { data } = authClient.useSession();

  return data ? children : fallback;
}
