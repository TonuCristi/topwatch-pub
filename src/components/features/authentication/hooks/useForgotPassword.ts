import { useState, useTransition } from "react";

import { ForgotPassword } from "@/lib/types/user";
import { authClient } from "@/lib/auth/auth-client";

export function useForgotPassword() {
  const [isLoading, startTransition] = useTransition();
  const [error, setError] = useState<string>("");
  const [isEmailSent, setIsEmailSent] = useState<boolean>(false);

  function forgotPassword(credentials: ForgotPassword) {
    setError("");

    startTransition(async () => {
      try {
        const { data, error } = await authClient.requestPasswordReset({
          email: credentials.email,
          redirectTo: "http://localhost:3000/reset-password",
        });

        if (error) {
          throw new Error(error.message);
        }

        if (data?.status) {
          setIsEmailSent(true);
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

  return { forgotPassword, isEmailSent, isLoading, error };
}
