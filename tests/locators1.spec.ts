import { test, expect } from "@playwright/test";

test("Locators-CSS", async ({ page }) => {
  test.slow();
  await page.goto("https://testautomationpractice.blogspot.com/");

  // css-- ID, class, attributename and value,tagname.

  //   ID-- very very important  (#ID)
  //   fill()
  await page.locator("#name").fill("priya");
  await page.locator("#email").fill("priya@123");

  //   class(.class)
  await page.locator(".form-control").nth(2).fill("1234567890");
  await page.waitForTimeout(2000);
  const phone = page.locator('[placeholder="Enter Phone"]');
  await phone.fill("4569871256");
  await page.waitForTimeout(2000);
  //   type()
  await page.locator('[id="textarea"]').type("ANNA NAGAR", { delay: 300 });
  await page.waitForTimeout(2000);
  //   clear()
  await page.locator('[id="textarea"]').clear();
  //   pressSequentially()
  await page
    .locator('[id="textarea"]')
    .pressSequentially(" Arumbakkam", { delay: 300 });
  await page.waitForTimeout(2000);

  // xpath
  // basic xpath
  await page.locator('//input[@id="tuesday"]').check();
  // in build methods
});