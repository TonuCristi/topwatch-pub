import { useState, useTransition } from "react";

import { Register } from "@/lib/types/user";
import { authClient } from "@/lib/auth/auth-client";
import { useRouter } from "next/navigation";

export function useRegister() {
  const router = useRouter();
  const [isLoading, startTransition] = useTransition();
  const [error, setError] = useState<string>("");

  function register(newUser: Register) {
    setError("");

    startTransition(async () => {
      try {
        const { email, fullName, password } = newUser;

        const { error } = await authClient.signUp.email(
          {
            name: fullName,
            email,
            password,
          },
          {
            onSuccess: () => router.push("/"),
          },
        );

        if (error) {
          throw new Error(
            "Nu s-a putut crea contul. Verifică datele introduse.",
          );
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

  function registerWithGoogle() {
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

  return { register, registerWithGoogle, isLoading, error };
}
