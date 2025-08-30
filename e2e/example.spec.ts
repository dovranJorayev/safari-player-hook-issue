import { expect, test } from "@playwright/test";

test("homepage loads correctly", async ({ page }) => {
  await page.goto("/");

  // Check if the page title contains "Create Next App"
  await expect(page).toHaveTitle(/Create Next App/);

  // Check if the main heading is visible
  await expect(page.locator("main")).toBeVisible();
});

test("navigation works", async ({ page }) => {
  await page.goto("/");

  // Verify the page loads
  await expect(page.locator("main")).toBeVisible();

  // Add more navigation tests as your app grows
});
