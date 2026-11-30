import { test, expect } from "./fixtures/a11y.fixture";

test.describe("accessibility: public pages", () => {
  test("landing page has no WCAG violations", async ({ page, makeAxeBuilder }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { level: 1, name: /master the depths of web engineering/i }),
    ).toBeVisible();

    const results = await makeAxeBuilder().analyze();
    expect(results.violations).toEqual([]);
  });

  test("quiz selection page has no WCAG violations", async ({ page, makeAxeBuilder }) => {
    await page.goto("/quiz");
    await expect(page.getByRole("button", { name: /start quiz/i })).toBeVisible();

    const results = await makeAxeBuilder().analyze();
    expect(results.violations).toEqual([]);
  });

  test("sign-in page has no WCAG violations", async ({ page, makeAxeBuilder }) => {
    await page.goto("/sign-in");

    // If authenticated, the page redirects to /admin. Skip in that case.
    if (page.url().includes("/admin")) {
      test.skip();
      return;
    }

    await expect(page.getByLabel(/email/i)).toBeVisible();

    const results = await makeAxeBuilder().analyze();
    expect(results.violations).toEqual([]);
  });
});
