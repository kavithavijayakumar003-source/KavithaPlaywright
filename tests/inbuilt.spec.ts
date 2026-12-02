import { test } from '@playwright/test';

test.only('Practice getByPlaceholder, getByLabel and XPath', async ({ page }) => {

    await page.goto('https://selectorshub.com/xpath-practice-page/');
    await page.waitForTimeout(3000);
;
    await page.getByPlaceholder('Enter email').fill('kavitha@gmail.com');
    await page.waitForTimeout(3000);
  
    await page.getByPlaceholder('Enter Password').fill('Kavitha@123');
    await page.waitForTimeout(3000);
 
    await page.getByPlaceholder('Enter your company').first().fill('EnelX');
    await page.waitForTimeout(3000);
   
    await page.getByPlaceholder('Enter your mobile number').first().fill('9344492327');
    await page.waitForTimeout(3000);
 
    await page.getByLabel('Country').first().fill('India');
    await page.waitForTimeout(3000);

      await page.locator('//button[@value="Submit"]').click();
    await page.waitForTimeout(3000);

});