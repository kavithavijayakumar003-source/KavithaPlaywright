import { test, expect}  from "@playwright/test"

test ("Select dropdown", async ({ page }) => {

await page.goto("https://letcode.in/dropdowns");
const dropdown = page.locator("#fruits");
 await dropdown.selectOption({ label: "Apple" }); 
  await page.waitForTimeout(2000);
  await dropdown.selectOption({ value : "2" }); 
  await page.waitForTimeout(2000); 
await dropdown.selectOption({ index : 5 }); 
  await page.waitForTimeout(2000);      

const totalOptions = await dropdown.locator("option").count();
  console.log(totalOptions);

  await expect(dropdown).toBeVisible();
  const edit = await dropdown.isEditable();
  console.log(edit);
  await expect(dropdown).toBeEditable();
  await expect(dropdown).toBeEnabled();


});