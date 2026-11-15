import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { profile } from "@/content/profile";
import { sendNotification } from "./email";

const input = { name: "Ada", email: "ada@example.com", message: "Hello there, let's talk." };

describe("sendNotification", () => {
  beforeEach(() => {
    vi.stubEnv("DATABASE_URL", "postgres://user:pass@localhost/db");
    vi.stubEnv("AUTH_SECRET", "secret");
    vi.stubEnv("ADMIN_GITHUB_ID", "1");
    vi.stubEnv("BREVO_API_KEY", "key");
    vi.stubEnv("CONTACT_FROM_EMAIL", "site@example.com");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("emails the owner with the visitor as reply-to", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response("{}", { status: 201 }));
    vi.stubGlobal("fetch", fetchMock);

    await sendNotification(input);

    const [, init] = fetchMock.mock.calls[0];
    const body = JSON.parse(init.body);
    expect(init.headers["api-key"]).toBe("key");
    expect(body.to).toEqual([{ email: profile.email }]);
    expect(body.replyTo).toEqual({ email: input.email, name: input.name });
    expect(body.textContent).toContain(input.message);
  });

  it("throws when Brevo rejects the request", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("bad key", { status: 401 })));
    await expect(sendNotification(input)).rejects.toThrow("Brevo responded 401: bad key");
  });
});
