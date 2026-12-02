import { test, expect } from "@playwright/test";

test("Select dropdown", async ({ page }) => {
  //   await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto("https://testautomationpractice.blogspot.com/");
  await expect(page).toHaveURL("https://testautomationpractice.blogspot.com/");
  await expect(page).toHaveTitle("Automation Testing Practice");

  const dropdown = page.locator("#country");
  await dropdown.scrollIntoViewIfNeeded();

  await expect(dropdown).toBeVisible();
  const edit = await dropdown.isEditable();
  console.log(edit);
  await expect(dropdown).toBeEditable();
  await expect(dropdown).toBeEnabled();

  const totalOptions = await dropdown.locator("option").count();
  console.log(totalOptions);
  await expect.soft(dropdown.locator("option")).toHaveCount(8);
  expect(totalOptions).toBe(10);

  //   selectOption()--single select dropdown
  await dropdown.selectOption({ value: "uk" }); //using value attribute
  await page.waitForTimeout(2000);
  await dropdown.selectOption({ label: "France" }); //using visible text
  await page.waitForTimeout(2000);
  await dropdown.selectOption({ index: 5 }); //using index
  await page.waitForTimeout(2000);
});