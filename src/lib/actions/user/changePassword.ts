"use server";

import dbConnect from "@/lib/db";
import { ChangePassword } from "@/lib/types/user";
import { ZodError } from "zod";
import { getSession } from "./session";
import { changePasswordSchema } from "@/lib/validators/changePassword.schema";
import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";

export async function changePassword(passwords: ChangePassword): Promise<{
  message: string | null;
  error: string | null;
}> {
  try {
    const session = await getSession();

    if (!session) {
      throw new Error("Neautorizat!");
    }

    await dbConnect();

    await changePasswordSchema.parseAsync(passwords);

    await auth.api.changePassword({
      body: {
        newPassword: passwords.newPassword,
        currentPassword: passwords.oldPassword,
      },
      headers: await headers(),
    });

    return {
      message: "Parola schimbată cu succes!",
      error: null,
    };
  } catch (error) {
    if (error instanceof ZodError) {
      return {
        message: null,
        error: error.issues[0].message,
      };
    }

    if (error instanceof Error) {
      return {
        message: null,
        error: error.message,
      };
    }

    return {
      message: null,
      error: "Ceva nu a mers bine!",
    };
  }
}
