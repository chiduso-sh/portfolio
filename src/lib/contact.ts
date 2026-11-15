import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Tell me your name.").max(100, "That name is too long."),
  email: z.email("That email doesn't look right.").max(200, "That email is too long."),
  message: z
    .string()
    .trim()
    .min(10, "A little more detail, please.")
    .max(5000, "Keep it under 5,000 characters."),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      notice?: string;
      errors?: Partial<Record<keyof ContactInput, string[]>>;
      values: Partial<ContactInput>;
    };
