import { expect, test } from "@playwright/test";

test("login response Set-Cookie header carries Secure; HttpOnly; SameSite=Strict", async ({
  request,
}) => {
  const response = await request.get("/api/auth/session");

  const setCookie = response.headers()["set-cookie"] ?? "";
  const cookies = Array.isArray(setCookie) ? setCookie : [setCookie];

  for (const cookie of cookies) {
    if (!cookie) continue;

    expect(cookie.toLowerCase()).toContain("secure");
    expect(cookie.toLowerCase()).toContain("httponly");
    expect(cookie.toLowerCase()).toContain("samesite=strict");
  }
});

test("referral tracking cookie carries Secure; SameSite=Strict", async ({ request }) => {
  const response = await request.get("/?ref=ABC123", {
    headers: { origin: process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000" },
  });

  const setCookie = response.headers()["set-cookie"] ?? "";
  const cookies = (Array.isArray(setCookie) ? setCookie : [setCookie]).filter(Boolean);

  const refCookie = cookies.find((c) => c.startsWith("ref="));
  if (refCookie) {
    expect(refCookie.toLowerCase()).toContain("secure");
    expect(refCookie.toLowerCase()).toContain("samesite=strict");
  }
});
