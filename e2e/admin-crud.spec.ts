import { test, expect } from "@playwright/test";

test.describe("admin question management", () => {
  test("admin dashboard displays stats", async ({ page }) => {
    await page.goto("/admin");

    await expect(page.getByRole("heading", { name: /dashboard/i })).toBeVisible();
    await expect(page.getByText(/total questions/i)).toBeVisible();
  });

  test("admin can create a new question", async ({ page }) => {
    const uniqueText = `E2E test question ${Date.now()}: what is hoisting in JavaScript?`;

    await page.goto("/admin/questions/new");

    await expect(page.getByRole("heading", { name: /create question/i })).toBeVisible();

    await page.getByLabel(/question text/i).fill(uniqueText);
    await page
      .getByLabel(/explanation/i)
      .fill("Hoisting moves declarations to the top of their scope.");
    await page.getByPlaceholder(/option 1/i).fill("A mechanism that moves declarations");
    await page.getByPlaceholder(/option 2/i).fill("A way to cache variables");
    await page.getByPlaceholder(/option 3/i).fill("A syntax error");
    await page.getByPlaceholder(/option 4/i).fill("A browser API");

    await page.getByRole("radio").first().check();

    await page.getByLabel(/category/i).selectOption("JS Quirks");
    await page.getByLabel(/difficulty/i).selectOption("medium");

    await page.getByRole("button", { name: /create question/i }).click();

    await expect(page).toHaveURL(/\/admin\/questions$/, { timeout: 15_000 });
    await expect(page.getByText(uniqueText)).toBeVisible({ timeout: 15_000 });
  });

  test("admin can delete a question", async ({ page }) => {
    const uniqueText = `E2E delete test ${Date.now()}: what is hoisting in JavaScript?`;

    await page.goto("/admin/questions/new");

    await page.getByLabel(/question text/i).fill(uniqueText);
    await page
      .getByLabel(/explanation/i)
      .fill("Hoisting moves declarations to the top of their scope.");
    await page.getByPlaceholder(/option 1/i).fill("A mechanism that moves declarations");
    await page.getByPlaceholder(/option 2/i).fill("A way to cache variables");
    await page.getByPlaceholder(/option 3/i).fill("A syntax error");
    await page.getByPlaceholder(/option 4/i).fill("A browser API");
    await page.getByRole("radio").first().check();
    await page.getByLabel(/category/i).selectOption("JS Quirks");
    await page.getByLabel(/difficulty/i).selectOption("medium");
    await page.getByRole("button", { name: /create question/i }).click();

    await expect(page).toHaveURL(/\/admin\/questions$/, { timeout: 15_000 });

    page.on("dialog", (dialog) => dialog.accept());

    const row = page.getByRole("row").filter({ hasText: uniqueText });
    await row.getByRole("button", { name: /delete/i }).click();

    await expect(page.getByText(uniqueText)).not.toBeVisible({ timeout: 10_000 });
  });
});
