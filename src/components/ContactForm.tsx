"use client";

import { useActionState } from "react";
import { submitContact } from "@/app/actions/contact";
import type { ContactInput, ContactState } from "@/lib/contact";

const inputClass =
  "w-full rounded-lg border border-line bg-transparent px-4 py-3 outline-none transition-colors focus:border-accent";

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, {
    status: "idle",
  } as ContactState);

  if (state.status === "success") {
    return (
      <p role="status" className="rounded-lg border border-accent p-6">
        Thanks, your message is in. I&apos;ll reply by email.
      </p>
    );
  }

  const failed = state.status === "error" ? state : undefined;
  const field = (name: keyof ContactInput) => ({
    id: name,
    name,
    defaultValue: failed?.values[name],
    "aria-invalid": Boolean(failed?.errors?.[name]),
    "aria-describedby": `${name}-error`,
    className: inputClass,
  });
  const error = (name: keyof ContactInput) => (
    <p id={`${name}-error`} className="mt-1.5 text-sm text-red-400">
      {failed?.errors?.[name]?.[0]}
    </p>
  );

  return (
    <form action={action} className="grid gap-4" noValidate>
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm">
          Name
        </label>
        <input {...field("name")} autoComplete="name" />
        {error("name")}
      </div>
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm">
          Email
        </label>
        <input {...field("email")} type="email" autoComplete="email" />
        {error("email")}
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm">
          Message
        </label>
        <textarea {...field("message")} rows={5} />
        {error("message")}
      </div>

      <div aria-hidden className="absolute -left-[9999px]">
        <input name="company" tabIndex={-1} autoComplete="off" />
      </div>

      {failed?.notice && <p className="text-sm text-red-400">{failed.notice}</p>}

      <button
        type="submit"
        disabled={pending}
        className="justify-self-start rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-accent-fg transition-opacity hover:opacity-85 disabled:opacity-50"
      >
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
