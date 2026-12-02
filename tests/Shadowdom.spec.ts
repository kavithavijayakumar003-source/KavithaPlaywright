import { test, expect } from "@playwright/test";

test("shadowdom", async ({ page }) => {
  await page.goto("https://selectorshub.com/xpath-practice-page/");
  await page.waitForTimeout(2000);

  await page.locator("#kils").fill("kavi");
  await page.waitForTimeout(2000);

    await page.locator("#pizza").fill("hari");
    await page.waitForTimeout(2000);


        await page.locator("#training").fill("abcd");
    await page.waitForTimeout(2000);





 // await page.locator("#kils").clear();


  
 // await page.getByPlaceholder("enter name").fill("kavitha");
  //await page.waitForTimeout(2000);



  //await page.locator('input[title="user name field"]').fill("haritha")
await page.waitForTimeout(2000);


});
