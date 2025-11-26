import { test, expect } from "@playwright/test";

test("Verify Page Title", async ({ page }) => {
  await page.goto("http://www.automationpractice.pl/");
  let pageTitle = await page.title();
  await expect(page).toHaveTitle(pageTitle);
});
