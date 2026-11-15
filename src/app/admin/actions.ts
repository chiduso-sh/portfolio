"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { getDb } from "@/db";
import { messages } from "@/db/schema";
import { auth, signIn, signOut } from "@/lib/auth";

export async function signInAdmin() {
  await signIn("github", { redirectTo: "/admin" });
}

export async function signOutAdmin() {
  await signOut({ redirectTo: "/" });
}

export async function markRead(id: number) {
  if (!(await auth())) throw new Error("Unauthorized");
  await getDb().update(messages).set({ readAt: new Date() }).where(eq(messages.id, id));
  revalidatePath("/admin");
}
