import { test as setup, expect } from "@playwright/test";

const authFile = "playwright/.auth/admin.json";

setup("authenticate as admin", async ({ page }) => {
  await page.goto("/sign-in");

  const email = process.env["ADMIN_EMAIL"] ?? "admin@devreview.test";
  const password = process.env["ADMIN_PASSWORD"] ?? "password123";

  await page.getByLabel(/email/i).fill(email);
  await page.getByLabel(/password/i).fill(password);
  await page.getByRole("button", { name: /sign in/i }).click();

  await page.waitForURL(/\/admin/, { timeout: 15000 });
  await expect(page.getByRole("heading", { name: /dashboard/i })).toBeVisible();

  await page.context().storageState({ path: authFile });
});
