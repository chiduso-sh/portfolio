"use server";

import { createHash } from "node:crypto";
import { and, count, eq, gt } from "drizzle-orm";
import { headers } from "next/headers";
import { after } from "next/server";
import { z } from "zod";
import { profile } from "@/content/profile";
import { getDb } from "@/db";
import { messages } from "@/db/schema";
import { contactSchema, type ContactState } from "@/lib/contact";
import { sendNotification } from "@/lib/email";
import { serverEnv } from "@/lib/env";

const MESSAGES_PER_HOUR = 5;

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Honeypot: humans never see this field, so a value means a bot. Pretend it worked.
  if (formData.get("company")) return { status: "success" };

  const values = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    message: String(formData.get("message") ?? ""),
  };
  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    return { status: "error", errors: z.flattenError(parsed.error).fieldErrors, values };
  }

  try {
    const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
    const ipHash = createHash("sha256")
      .update(ip + serverEnv().AUTH_SECRET)
      .digest("hex");
    const db = getDb();

    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    const [{ recent }] = await db
      .select({ recent: count() })
      .from(messages)
      .where(and(eq(messages.ipHash, ipHash), gt(messages.createdAt, oneHourAgo)));
    if (recent >= MESSAGES_PER_HOUR) {
      return { status: "error", notice: "Too many messages. Please try again in an hour.", values };
    }

    await db.insert(messages).values({ ...parsed.data, ipHash });
  } catch (error) {
    // Misconfiguration or a database outage: log it for the owner, give the visitor a way through.
    console.error("Contact form failed to save a message", error);
    return {
      status: "error",
      notice: `Something went wrong on my end. Please email me at ${profile.email}.`,
      values,
    };
  }

  // The message is saved either way; email delivery shouldn't make the visitor wait.
  after(() => sendNotification(parsed.data));

  return { status: "success" };
}
