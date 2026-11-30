import { test, expect } from "./fixtures/a11y.fixture";

test.describe("accessibility: admin dashboard", () => {
  test("admin dashboard has no WCAG violations", async ({ page, makeAxeBuilder }) => {
    await page.goto("/admin");
    await expect(page.getByRole("heading", { name: /dashboard/i })).toBeVisible();

    const results = await makeAxeBuilder().analyze();
    expect(results.violations).toEqual([]);
  });

  test("questions list page has no WCAG violations", async ({ page, makeAxeBuilder }) => {
    await page.goto("/admin/questions");
    await expect(page.getByRole("heading", { name: /questions/i })).toBeVisible();

    const results = await makeAxeBuilder().analyze();
    expect(results.violations).toEqual([]);
  });

  test("new question form has no WCAG violations", async ({ page, makeAxeBuilder }) => {
    await page.goto("/admin/questions/new");
    await expect(page.getByRole("heading", { name: /create question/i })).toBeVisible();

    const results = await makeAxeBuilder().analyze();
    expect(results.violations).toEqual([]);
  });
});
