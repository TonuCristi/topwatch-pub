import { useState, useTransition } from "react";

import { ResetPassword } from "@/lib/types/user";
import { authClient } from "@/lib/auth/auth-client";

export function useResetPassword() {
  const [isLoading, startTransition] = useTransition();
  const [error, setError] = useState<string>("");

  function resetPassword(credentials: ResetPassword) {
    setError("");

    startTransition(async () => {
      try {
        const token = new URLSearchParams(window.location.search).get("token");

        if (!token) {
          throw new Error("Ceva nu a mers bine!");
        }

        const { error } = await authClient.resetPassword({
          newPassword: credentials.newPassword,
          token,
        });

        if (error) {
          throw new Error(error.message);
        }
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Ceva nu a mers bine!");
        }
      }
    });
  }

  return { resetPassword, isLoading, error };
}
