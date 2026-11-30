import { test, expect } from "@playwright/test";

test.describe("public quiz journey", () => {
  test("landing page shows hero and categories", async ({ page }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", { name: /master the depths of web engineering/i }),
    ).toBeVisible();

    await expect(page.getByRole("link", { name: "DevReview" })).toBeVisible();
    await expect(page.getByRole("link", { name: /js quirks/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /web architecture/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /accessibility/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /networking/i })).toBeVisible();
  });

  test("user can start a quiz and answer a question", async ({ page }) => {
    await page.goto("/quiz");

    await expect(page.getByRole("button", { name: /start quiz/i })).toBeVisible();

    await page.getByRole("button", { name: /start quiz/i }).click();

    await expect(page.getByText(/question 1 of/i)).toBeVisible();

    const firstOption = page.getByRole("radio").first();
    await firstOption.click();

    await expect(page.getByText(/correct|incorrect/i).first()).toBeVisible();
  });

  test("quiz result shows score and allows restart", async ({ page }) => {
    await page.goto("/quiz");
    await page.getByRole("button", { name: /start quiz/i }).click();

    const totalText = await page.getByText(/question 1 of (\d+)/i).textContent();
    const total = Number(totalText?.match(/of (\d+)/i)?.[1] ?? 10);

    for (let i = 0; i < total; i++) {
      const option = page.getByRole("radio").first();
      if (await option.isVisible().catch(() => false)) {
        await option.click();
      }

      const nextButton = page.getByRole("button", { name: /next question|see results/i });
      if (await nextButton.isVisible().catch(() => false)) {
        await nextButton.click();
      }
    }

    await expect(page.getByText(/quiz complete/i)).toBeVisible({ timeout: 10_000 });
    await expect(page.getByRole("button", { name: /try again/i })).toBeVisible();
  });
});
