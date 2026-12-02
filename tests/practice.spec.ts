import { test, expect } from "@playwright/test";

test("Locators-CSS", async ({ page }) => {
  test.slow();
  await page.goto("https://register.rediff.com/register/register.php?FormName=user_details");

   await page.locator('[placeholder="Enter your full name"]').fill("Kavitha");
     await page.waitForTimeout(2000);

   await page.locator('[placeholder="Enter Rediffmail ID"]').fill("kavi9840@123");
     await page.waitForTimeout(2000);

   await page.locator("#newpasswd").fill("kavi@123");
      await page.waitForTimeout(2000);

   await page.locator('#newpasswd1').fill("kavi@123");
         await page.waitForTimeout(2000);

      await page.locator('[placeholder="Enter recovery email"]').fill("manjesh@123");
      await page.waitForTimeout(2000);

      await page.locator('#mobno').fill("934449232");
            await page.waitForTimeout(2000);


         


 


});


