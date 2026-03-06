"use server";

import { getSession } from "../user/session";
import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { User } from "better-auth";

export async function getUsersAdmin(
  page: number,
  perPage: number,
): Promise<{
  pagesCount: number;
  users: User[];
  error: string | null;
}> {
  try {
    const session = await getSession();

    if (!session) {
      throw new Error("Neautorizat!");
    }

    if (session.user.role !== "admin") {
      throw new Error("Neautorizat!");
    }

    const usersData = await auth.api.listUsers({
      query: {
        limit: page * perPage,
        offset: page,
      },
      headers: await headers(),
    });

    return {
      pagesCount: Math.ceil(usersData.total / perPage),
      users: usersData.users,
      error: null,
    };
  } catch (error) {
    return {
      pagesCount: 0,
      users: [],
      error: error instanceof Error ? error.message : "Ceva nu a mers bine!",
    };
  }
}
