import { z } from "zod";

const schema = z.object({
  DATABASE_URL: z.url(),
  AUTH_SECRET: z.string().min(1),
  ADMIN_GITHUB_ID: z.string().regex(/^\d+$/, "Must be a numeric GitHub user ID"),
  BREVO_API_KEY: z.string().min(1),
  CONTACT_FROM_EMAIL: z.email(),
});

/** Read lazily so the site can build and render without backend secrets. */
export const serverEnv = () => schema.parse(process.env);
