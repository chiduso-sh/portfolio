import { desc } from "drizzle-orm";
import type { Metadata } from "next";
import { Suspense } from "react";
import { getDb } from "@/db";
import { messages } from "@/db/schema";
import { auth } from "@/lib/auth";
import { markRead, signInAdmin, signOutAdmin } from "./actions";

export const metadata: Metadata = { title: "Inbox", robots: { index: false } };

const buttonClass = "rounded-full border border-line px-4 py-2 text-sm hover:border-fg";

export default function AdminPage() {
  // The session is read per request, so it streams in behind Suspense.
  return (
    <Suspense>
      <Inbox />
    </Suspense>
  );
}

async function Inbox() {
  const session = await auth();

  if (!session) {
    return (
      <main className="grid min-h-screen place-items-center">
        <form action={signInAdmin}>
          <button className={buttonClass}>Sign in with GitHub</button>
        </form>
      </main>
    );
  }

  const inbox = await getDb().select().from(messages).orderBy(desc(messages.createdAt));

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <header className="mb-10 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Inbox</h1>
        <form action={signOutAdmin}>
          <button className={buttonClass}>Sign out</button>
        </form>
      </header>

      {inbox.length === 0 && <p className="text-muted">No messages yet.</p>}

      <ul className="grid gap-4">
        {inbox.map((m) => (
          <li
            key={m.id}
            className={`rounded-xl border p-5 ${m.readAt ? "border-line opacity-60" : "border-accent"}`}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <a href={`mailto:${m.email}`} className="font-medium hover:text-accent">
                {m.name} &lt;{m.email}&gt;
              </a>
              <time className="font-mono text-xs text-muted" dateTime={m.createdAt.toISOString()}>
                {m.createdAt.toLocaleString("en-GB", { timeZone: "Africa/Lagos" })}
              </time>
            </div>
            <p className="mt-3 text-pretty whitespace-pre-wrap">{m.message}</p>
            {!m.readAt && (
              <form action={markRead.bind(null, m.id)} className="mt-4">
                <button className={buttonClass}>Mark as read</button>
              </form>
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}
