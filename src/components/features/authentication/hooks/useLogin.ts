import { useState, useTransition } from "react";

import { Login } from "@/lib/types/user";
import { authClient } from "@/lib/auth/auth-client";

export function useLogin() {
  const [isLoading, startTransition] = useTransition();
  const [error, setError] = useState<string>("");

  function login(credentials: Login) {
    setError("");

    startTransition(async () => {
      try {
        const { error } = await authClient.signIn.email({
          ...credentials,
          callbackURL: "/",
          rememberMe: true,
        });

        if (error) {
          throw new Error("Email sau parolă invalidă!");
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

  function loginWithGoogle() {
    startTransition(async () => {
      try {
        const { error } = await authClient.signIn.social({
          provider: "google",
          callbackURL: "/",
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

  function loginWithFacebook() {
    startTransition(async () => {
      try {
        const { error } = await authClient.signIn.social({
          provider: "facebook",
          callbackURL: "/",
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

  return { login, loginWithGoogle, loginWithFacebook, isLoading, error };
}
