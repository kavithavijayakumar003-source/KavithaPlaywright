import {test,expect} from "@playwright/test"
test ("Multipledropdown", async({page})=>{

await page.goto("https://www.amazon.com/");
  await page.waitForTimeout(2000);


await expect(page).toHaveTitle("Amazon.com. Spend less. Smile more.");

  await page.waitForTimeout(2000);

await 






}
)