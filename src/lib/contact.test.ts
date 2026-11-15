import { describe, expect, it } from "vitest";
import { contactSchema } from "./contact";

const valid = { name: "Ada", email: "ada@example.com", message: "Hello, I have a role for you." };

describe("contactSchema", () => {
  it("accepts a valid message and trims whitespace", () => {
    const result = contactSchema.parse({ ...valid, name: "  Ada  " });
    expect(result.name).toBe("Ada");
  });

  it.each([
    ["name", { name: "A" }],
    ["email", { email: "not-an-email" }],
    ["message", { message: "hi" }],
  ])("rejects an invalid %s", (field, override) => {
    const result = contactSchema.safeParse({ ...valid, ...override });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].path).toEqual([field]);
  });
});
