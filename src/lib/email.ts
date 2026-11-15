import { profile } from "@/content/profile";
import type { ContactInput } from "./contact";
import { serverEnv } from "./env";

/** Emails the site owner about a new contact message. Plain text only, so no HTML injection. */
export async function sendNotification({ name, email, message }: ContactInput) {
  const { BREVO_API_KEY, CONTACT_FROM_EMAIL } = serverEnv();

  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": BREVO_API_KEY, "content-type": "application/json" },
    body: JSON.stringify({
      sender: { name: "Portfolio", email: CONTACT_FROM_EMAIL },
      to: [{ email: profile.email }],
      replyTo: { email, name },
      subject: `Portfolio message from ${name}`,
      textContent: `${message}\n\n— ${name} <${email}>`,
    }),
  });

  if (!response.ok) {
    throw new Error(`Brevo responded ${response.status}: ${await response.text()}`);
  }
}
