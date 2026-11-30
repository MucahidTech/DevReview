import { test, expect } from "@playwright/test";

test.describe("protected routes redirect anonymous users", () => {
  test("admin dashboard redirects to sign-in", async ({ page }) => {
    await page.goto("/admin");
    await page.waitForURL(/\/sign-in/);
    await expect(page.getByText(/access the devreview admin dashboard/i)).toBeVisible();
  });

  test("admin questions page redirects to sign-in", async ({ page }) => {
    await page.goto("/admin/questions");
    await page.waitForURL(/\/sign-in/);
  });
});
